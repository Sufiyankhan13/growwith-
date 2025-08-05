import { Request, Response } from 'express';
import { UserService } from '@/services/UserService';
import { logger } from '@/utils/logger';
import { ValidationError, UnauthorizedError } from '@/middleware/errorHandler';
import type { 
  UpdateProfileRequest, 
  SearchUsersRequest, 
  AddSkillRequest, 
  UpdateSkillRequest 
} from '@/types/api';

export class UserController {
  private userService = new UserService();

  // Get user by ID
  async getUserById(req: Request, res: Response): Promise<void> {
    try {
      const { userId } = req.params;

      if (!userId) {
        throw new ValidationError('User ID is required');
      }

      const user = await this.userService.getUserById(userId);

      res.json({
        success: true,
        data: user,
        message: 'User retrieved successfully',
      });
    } catch (error) {
      logger.error('Get user by ID failed:', error);
      throw error;
    }
  }

  // Update user profile
  async updateProfile(req: Request, res: Response): Promise<void> {
    try {
      if (!req.user?.userId) {
        throw new UnauthorizedError('User not authenticated');
      }

      const { userId } = req.params;
      const data: UpdateProfileRequest = req.body;

      const profile = await this.userService.updateProfile(userId, data);

      logger.info('User profile updated', {
        userId,
        updatedBy: req.user.userId,
      });

      res.json({
        success: true,
        data: profile,
        message: 'Profile updated successfully',
      });
    } catch (error) {
      logger.error('Update profile failed:', error);
      throw error;
    }
  }

  // Search users
  async searchUsers(req: Request, res: Response): Promise<void> {
    try {
      const params: SearchUsersRequest = {
        query: req.query.query as string,
        skills: req.query.skills as string[],
        location: req.query.location as string,
        userType: req.query.userType as string,
        experience: req.query.experience as string,
        isExpert: req.query.isExpert === 'true',
        limit: req.query.limit ? parseInt(req.query.limit as string) : 20,
        offset: req.query.offset ? parseInt(req.query.offset as string) : 0,
        sortBy: req.query.sortBy as 'relevance' | 'name' | 'experience' | 'rating',
        sortOrder: req.query.sortOrder as 'asc' | 'desc',
      };

      const result = await this.userService.searchUsers(params);

      res.json({
        success: true,
        data: result.data,
        pagination: result.pagination,
        message: 'Users retrieved successfully',
      });
    } catch (error) {
      logger.error('Search users failed:', error);
      throw error;
    }
  }

  // Get user skills
  async getUserSkills(req: Request, res: Response): Promise<void> {
    try {
      const { userId } = req.params;

      if (!userId) {
        throw new ValidationError('User ID is required');
      }

      const skills = await this.userService.getUserSkills(userId);

      res.json({
        success: true,
        data: skills,
        message: 'User skills retrieved successfully',
      });
    } catch (error) {
      logger.error('Get user skills failed:', error);
      throw error;
    }
  }

  // Add user skill
  async addUserSkill(req: Request, res: Response): Promise<void> {
    try {
      if (!req.user?.userId) {
        throw new UnauthorizedError('User not authenticated');
      }

      const { userId } = req.params;
      const data: AddSkillRequest = req.body;

      if (!data.skillId || !data.proficiencyLevel) {
        throw new ValidationError('Skill ID and proficiency level are required');
      }

      const userSkill = await this.userService.addUserSkill(userId, data);

      logger.info('User skill added', {
        userId,
        skillId: data.skillId,
      });

      res.status(201).json({
        success: true,
        data: userSkill,
        message: 'Skill added successfully',
      });
    } catch (error) {
      logger.error('Add user skill failed:', error);
      throw error;
    }
  }

  // Update user skill
  async updateUserSkill(req: Request, res: Response): Promise<void> {
    try {
      if (!req.user?.userId) {
        throw new UnauthorizedError('User not authenticated');
      }

      const { userId, skillId } = req.params;
      const data: UpdateSkillRequest = req.body;

      if (!skillId) {
        throw new ValidationError('Skill ID is required');
      }

      const userSkill = await this.userService.updateUserSkill(userId, skillId, data);

      logger.info('User skill updated', {
        userId,
        skillId,
      });

      res.json({
        success: true,
        data: userSkill,
        message: 'Skill updated successfully',
      });
    } catch (error) {
      logger.error('Update user skill failed:', error);
      throw error;
    }
  }

  // Remove user skill
  async removeUserSkill(req: Request, res: Response): Promise<void> {
    try {
      if (!req.user?.userId) {
        throw new UnauthorizedError('User not authenticated');
      }

      const { userId, skillId } = req.params;

      if (!skillId) {
        throw new ValidationError('Skill ID is required');
      }

      await this.userService.removeUserSkill(userId, skillId);

      logger.info('User skill removed', {
        userId,
        skillId,
      });

      res.json({
        success: true,
        message: 'Skill removed successfully',
      });
    } catch (error) {
      logger.error('Remove user skill failed:', error);
      throw error;
    }
  }

  // Get user experience
  async getUserExperience(req: Request, res: Response): Promise<void> {
    try {
      const { userId } = req.params;

      if (!userId) {
        throw new ValidationError('User ID is required');
      }

      const experience = await this.userService.getUserExperience(userId);

      res.json({
        success: true,
        data: experience,
        message: 'User experience retrieved successfully',
      });
    } catch (error) {
      logger.error('Get user experience failed:', error);
      throw error;
    }
  }

  // Get user education
  async getUserEducation(req: Request, res: Response): Promise<void> {
    try {
      const { userId } = req.params;

      if (!userId) {
        throw new ValidationError('User ID is required');
      }

      const education = await this.userService.getUserEducation(userId);

      res.json({
        success: true,
        data: education,
        message: 'User education retrieved successfully',
      });
    } catch (error) {
      logger.error('Get user education failed:', error);
      throw error;
    }
  }

  // Get user certifications
  async getUserCertifications(req: Request, res: Response): Promise<void> {
    try {
      const { userId } = req.params;

      if (!userId) {
        throw new ValidationError('User ID is required');
      }

      const certifications = await this.userService.getUserCertifications(userId);

      res.json({
        success: true,
        data: certifications,
        message: 'User certifications retrieved successfully',
      });
    } catch (error) {
      logger.error('Get user certifications failed:', error);
      throw error;
    }
  }
}