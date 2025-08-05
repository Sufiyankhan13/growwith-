import db from '@/config/database';
import { cache } from '@/config/redis';
import { logger } from '@/utils/logger';
import { NotFoundError, ValidationError, ConflictError } from '@/middleware/errorHandler';
import type { 
  User, 
  UserProfile, 
  UserSkill, 
  WorkExperience, 
  Education, 
  Certification 
} from '@/types/database';
import type { 
  UserWithProfile, 
  UpdateProfileRequest, 
  SearchUsersRequest, 
  PaginatedResponse,
  AddSkillRequest,
  UpdateSkillRequest 
} from '@/types/api';

export class UserService {
  // Get user by ID with profile
  async getUserById(userId: string): Promise<UserWithProfile> {
    try {
      // Try cache first
      const cacheKey = `user:${userId}`;
      const cachedUser = await cache.get<UserWithProfile>(cacheKey);
      
      if (cachedUser) {
        return cachedUser;
      }

      // Query database
      const result = await db('users')
        .leftJoin('user_profiles', 'users.id', 'user_profiles.user_id')
        .where('users.id', userId)
        .where('users.status', 'active')
        .select([
          'users.*',
          'user_profiles.first_name',
          'user_profiles.last_name',
          'user_profiles.headline',
          'user_profiles.summary',
          'user_profiles.location',
          'user_profiles.avatar_url',
          'user_profiles.banner_url',
          'user_profiles.website_url',
          'user_profiles.linkedin_url',
          'user_profiles.github_url',
          'user_profiles.twitter_url',
          'user_profiles.portfolio_url',
          'user_profiles.date_of_birth',
          'user_profiles.phone',
          'user_profiles.is_expert',
          'user_profiles.is_recruiter',
          'user_profiles.preferences',
        ])
        .first();

      if (!result) {
        throw new NotFoundError('User');
      }

      const user = this.formatUserWithProfile(result);

      // Cache for 5 minutes
      await cache.set(cacheKey, user, 300);

      return user;
    } catch (error) {
      logger.error('Get user by ID failed:', error);
      throw error;
    }
  }

  // Update user profile
  async updateProfile(userId: string, data: UpdateProfileRequest): Promise<UserProfile> {
    try {
      // Validate user exists
      const user = await db('users').where('id', userId).first();
      if (!user) {
        throw new NotFoundError('User');
      }

      // Update profile
      const [updatedProfile] = await db('user_profiles')
        .where('user_id', userId)
        .update({
          ...data,
          updated_at: new Date(),
        })
        .returning('*');

      if (!updatedProfile) {
        throw new NotFoundError('User profile');
      }

      // Invalidate cache
      await cache.del(`user:${userId}`);

      logger.info('User profile updated', { userId });

      return updatedProfile;
    } catch (error) {
      logger.error('Update profile failed:', error);
      throw error;
    }
  }

  // Search users
  async searchUsers(params: SearchUsersRequest): Promise<PaginatedResponse<UserWithProfile>> {
    try {
      const {
        query,
        skills,
        location,
        userType,
        experience,
        isExpert,
        limit = 20,
        offset = 0,
        sortBy = 'relevance',
        sortOrder = 'desc',
      } = params;

      let queryBuilder = db('users')
        .leftJoin('user_profiles', 'users.id', 'user_profiles.user_id')
        .where('users.status', 'active');

      // Text search
      if (query) {
        queryBuilder = queryBuilder.where(function() {
          this.whereILike('user_profiles.first_name', `%${query}%`)
              .orWhereILike('user_profiles.last_name', `%${query}%`)
              .orWhereILike('user_profiles.headline', `%${query}%`)
              .orWhereILike('user_profiles.summary', `%${query}%`);
        });
      }

      // User type filter
      if (userType) {
        queryBuilder = queryBuilder.where('users.user_type', userType);
      }

      // Expert filter
      if (isExpert !== undefined) {
        queryBuilder = queryBuilder.where('user_profiles.is_expert', isExpert);
      }

      // Location filter
      if (location) {
        queryBuilder = queryBuilder.whereRaw(
          "user_profiles.location->>'city' ILIKE ? OR user_profiles.location->>'state' ILIKE ? OR user_profiles.location->>'country' ILIKE ?",
          [`%${location}%`, `%${location}%`, `%${location}%`]
        );
      }

      // Skills filter
      if (skills && skills.length > 0) {
        queryBuilder = queryBuilder
          .leftJoin('user_skills', 'users.id', 'user_skills.user_id')
          .leftJoin('skills', 'user_skills.skill_id', 'skills.id')
          .whereIn('skills.name', skills)
          .groupBy('users.id', 'user_profiles.id')
          .having(db.raw('COUNT(DISTINCT skills.id) = ?', [skills.length]));
      }

      // Sorting
      switch (sortBy) {
        case 'name':
          queryBuilder = queryBuilder.orderBy('user_profiles.first_name', sortOrder);
          break;
        case 'experience':
          // This would require calculating experience from work_experience table
          queryBuilder = queryBuilder.orderBy('user_profiles.created_at', sortOrder);
          break;
        case 'rating':
          // This would require joining with expert_profiles
          queryBuilder = queryBuilder.orderBy('user_profiles.created_at', sortOrder);
          break;
        default:
          queryBuilder = queryBuilder.orderBy('user_profiles.updated_at', sortOrder);
      }

      // Get total count
      const totalQuery = queryBuilder.clone().clearSelect().clearOrder().count('DISTINCT users.id as count');
      const [{ count }] = await totalQuery;
      const total = parseInt(count as string);

      // Get paginated results
      const users = await queryBuilder
        .select([
          'users.*',
          'user_profiles.first_name',
          'user_profiles.last_name',
          'user_profiles.headline',
          'user_profiles.summary',
          'user_profiles.location',
          'user_profiles.avatar_url',
          'user_profiles.banner_url',
          'user_profiles.website_url',
          'user_profiles.linkedin_url',
          'user_profiles.github_url',
          'user_profiles.twitter_url',
          'user_profiles.portfolio_url',
          'user_profiles.phone',
          'user_profiles.is_expert',
          'user_profiles.is_recruiter',
        ])
        .limit(limit)
        .offset(offset);

      const formattedUsers = users.map(user => this.formatUserWithProfile(user));

      return {
        data: formattedUsers,
        pagination: {
          total,
          limit,
          offset,
          page: Math.floor(offset / limit) + 1,
          totalPages: Math.ceil(total / limit),
          hasNext: offset + limit < total,
          hasPrev: offset > 0,
        },
      };
    } catch (error) {
      logger.error('Search users failed:', error);
      throw error;
    }
  }

  // Get user skills
  async getUserSkills(userId: string): Promise<UserSkill[]> {
    try {
      const skills = await db('user_skills')
        .leftJoin('skills', 'user_skills.skill_id', 'skills.id')
        .where('user_skills.user_id', userId)
        .select([
          'user_skills.*',
          'skills.name as skill_name',
          'skills.category as skill_category',
          'skills.icon_url as skill_icon_url',
        ])
        .orderBy('user_skills.is_primary', 'desc')
        .orderBy('user_skills.proficiency_level', 'desc');

      return skills;
    } catch (error) {
      logger.error('Get user skills failed:', error);
      throw error;
    }
  }

  // Add user skill
  async addUserSkill(userId: string, data: AddSkillRequest): Promise<UserSkill> {
    try {
      // Check if skill exists
      const skill = await db('skills').where('id', data.skillId).first();
      if (!skill) {
        throw new NotFoundError('Skill');
      }

      // Check if user already has this skill
      const existingSkill = await db('user_skills')
        .where('user_id', userId)
        .where('skill_id', data.skillId)
        .first();

      if (existingSkill) {
        throw new ConflictError('User already has this skill');
      }

      // Add skill
      const [userSkill] = await db('user_skills')
        .insert({
          user_id: userId,
          skill_id: data.skillId,
          proficiency_level: data.proficiencyLevel,
          years_experience: data.yearsExperience,
        })
        .returning('*');

      // Update skill usage count
      await db('skills')
        .where('id', data.skillId)
        .increment('usage_count', 1);

      // Invalidate cache
      await cache.del(`user:${userId}`);

      logger.info('User skill added', { userId, skillId: data.skillId });

      return userSkill;
    } catch (error) {
      logger.error('Add user skill failed:', error);
      throw error;
    }
  }

  // Update user skill
  async updateUserSkill(userId: string, skillId: string, data: UpdateSkillRequest): Promise<UserSkill> {
    try {
      const [updatedSkill] = await db('user_skills')
        .where('user_id', userId)
        .where('skill_id', skillId)
        .update({
          ...data,
          updated_at: new Date(),
        })
        .returning('*');

      if (!updatedSkill) {
        throw new NotFoundError('User skill');
      }

      // Invalidate cache
      await cache.del(`user:${userId}`);

      logger.info('User skill updated', { userId, skillId });

      return updatedSkill;
    } catch (error) {
      logger.error('Update user skill failed:', error);
      throw error;
    }
  }

  // Remove user skill
  async removeUserSkill(userId: string, skillId: string): Promise<void> {
    try {
      const deleted = await db('user_skills')
        .where('user_id', userId)
        .where('skill_id', skillId)
        .del();

      if (!deleted) {
        throw new NotFoundError('User skill');
      }

      // Update skill usage count
      await db('skills')
        .where('id', skillId)
        .decrement('usage_count', 1);

      // Invalidate cache
      await cache.del(`user:${userId}`);

      logger.info('User skill removed', { userId, skillId });
    } catch (error) {
      logger.error('Remove user skill failed:', error);
      throw error;
    }
  }

  // Get user work experience
  async getUserExperience(userId: string): Promise<WorkExperience[]> {
    try {
      const experience = await db('work_experience')
        .leftJoin('companies', 'work_experience.company_id', 'companies.id')
        .where('work_experience.user_id', userId)
        .select([
          'work_experience.*',
          'companies.name as company_name_full',
          'companies.logo_url as company_logo_url',
        ])
        .orderBy('work_experience.is_current', 'desc')
        .orderBy('work_experience.start_date', 'desc');

      return experience;
    } catch (error) {
      logger.error('Get user experience failed:', error);
      throw error;
    }
  }

  // Get user education
  async getUserEducation(userId: string): Promise<Education[]> {
    try {
      const education = await db('education')
        .where('user_id', userId)
        .orderBy('is_current', 'desc')
        .orderBy('start_date', 'desc');

      return education;
    } catch (error) {
      logger.error('Get user education failed:', error);
      throw error;
    }
  }

  // Get user certifications
  async getUserCertifications(userId: string): Promise<Certification[]> {
    try {
      const certifications = await db('certifications')
        .where('user_id', userId)
        .orderBy('issue_date', 'desc');

      return certifications;
    } catch (error) {
      logger.error('Get user certifications failed:', error);
      throw error;
    }
  }

  // Delete user account
  async deleteUser(userId: string): Promise<void> {
    try {
      await db.transaction(async (trx) => {
        // Soft delete - mark as deleted instead of actually deleting
        await trx('users')
          .where('id', userId)
          .update({
            status: 'deleted',
            email: `deleted_${userId}@deleted.com`, // Prevent email conflicts
            updated_at: new Date(),
          });

        // Deactivate all sessions
        await trx('user_sessions')
          .where('user_id', userId)
          .update({ is_active: false });
      });

      // Invalidate cache
      await cache.del(`user:${userId}`);

      logger.info('User account deleted', { userId });
    } catch (error) {
      logger.error('Delete user failed:', error);
      throw error;
    }
  }

  // Helper method to format user with profile
  private formatUserWithProfile(result: any): UserWithProfile {
    return {
      id: result.id,
      email: result.email,
      user_type: result.user_type,
      status: result.status,
      email_verified: result.email_verified,
      email_verified_at: result.email_verified_at,
      last_login_at: result.last_login_at,
      last_login_ip: result.last_login_ip,
      created_at: result.created_at,
      updated_at: result.updated_at,
      profile: {
        id: result.id,
        user_id: result.id,
        first_name: result.first_name,
        last_name: result.last_name,
        headline: result.headline,
        summary: result.summary,
        location: result.location,
        avatar_url: result.avatar_url,
        banner_url: result.banner_url,
        website_url: result.website_url,
        linkedin_url: result.linkedin_url,
        github_url: result.github_url,
        twitter_url: result.twitter_url,
        portfolio_url: result.portfolio_url,
        date_of_birth: result.date_of_birth,
        phone: result.phone,
        is_expert: result.is_expert,
        is_recruiter: result.is_recruiter,
        preferences: result.preferences,
        created_at: result.created_at,
        updated_at: result.updated_at,
      },
    };
  }
}