import db from '@/config/database';
import { cache } from '@/config/redis';
import { logger } from '@/utils/logger';
import { NotFoundError, ValidationError, ForbiddenError } from '@/middleware/errorHandler';
import type { Job, JobApplication, Company, Skill } from '@/types/database';
import type { 
  CreateJobRequest, 
  UpdateJobRequest, 
  SearchJobsRequest, 
  ApplyToJobRequest,
  UpdateApplicationStatusRequest,
  PaginatedResponse,
  JobWithDetails 
} from '@/types/api';

export class JobService {
  // Create new job posting
  async createJob(userId: string, data: CreateJobRequest): Promise<Job> {
    try {
      // Verify user can post jobs (recruiter or admin)
      const user = await db('users').where('id', userId).first();
      if (!user || !['recruiter', 'admin'].includes(user.user_type)) {
        throw new ForbiddenError('Only recruiters can post jobs');
      }

      // Verify company exists
      const company = await db('companies').where('id', data.companyId).first();
      if (!company) {
        throw new NotFoundError('Company');
      }

      // Create job
      const [job] = await db('jobs')
        .insert({
          ...data,
          posted_by: userId,
          company_id: data.companyId,
          employment_type: data.employmentType,
          remote_type: data.remoteType,
          experience_level: data.experienceLevel,
          salary_min: data.salaryMin,
          salary_max: data.salaryMax,
          salary_currency: data.salaryCurrency || 'USD',
          salary_period: data.salaryPeriod || 'yearly',
          required_skills: data.requiredSkills,
          preferred_skills: data.preferredSkills || [],
          application_deadline: data.applicationDeadline,
          positions_available: data.positionsAvailable || 1,
          is_featured: data.isFeatured || false,
          is_urgent: data.isUrgent || false,
          screening_questions: data.screeningQuestions || [],
        })
        .returning('*');

      logger.info('Job created', {
        jobId: job.id,
        companyId: data.companyId,
        postedBy: userId,
      });

      return job;
    } catch (error) {
      logger.error('Create job failed:', error);
      throw error;
    }
  }

  // Get job by ID with details
  async getJobById(jobId: string, userId?: string): Promise<JobWithDetails> {
    try {
      // Try cache first
      const cacheKey = `job:${jobId}`;
      const cachedJob = await cache.get<JobWithDetails>(cacheKey);

      if (cachedJob) {
        // Add user-specific data if authenticated
        if (userId) {
          cachedJob.is_saved = await this.isJobSaved(userId, jobId);
          cachedJob.is_applied = await this.hasUserApplied(userId, jobId);
        }
        return cachedJob;
      }

      // Query database
      const result = await db('jobs')
        .leftJoin('companies', 'jobs.company_id', 'companies.id')
        .where('jobs.id', jobId)
        .where('jobs.status', 'active')
        .select([
          'jobs.*',
          'companies.name as company_name',
          'companies.slug as company_slug',
          'companies.logo_url as company_logo_url',
          'companies.industry as company_industry',
          'companies.company_size',
          'companies.headquarters as company_headquarters',
          'companies.rating as company_rating',
        ])
        .first();

      if (!result) {
        throw new NotFoundError('Job');
      }

      // Get required skills details
      const requiredSkills = await db('skills')
        .whereIn('id', result.required_skills || [])
        .select('*');

      // Get preferred skills details
      const preferredSkills = await db('skills')
        .whereIn('id', result.preferred_skills || [])
        .select('*');

      // Format job with details
      const job: JobWithDetails = {
        ...result,
        company: {
          id: result.company_id,
          name: result.company_name,
          slug: result.company_slug,
          logo_url: result.company_logo_url,
          industry: result.company_industry,
          company_size: result.company_size,
          headquarters: result.company_headquarters,
          rating: result.company_rating,
        } as Company,
        required_skills_details: requiredSkills,
        preferred_skills_details: preferredSkills,
        is_saved: userId ? await this.isJobSaved(userId, jobId) : false,
        is_applied: userId ? await this.hasUserApplied(userId, jobId) : false,
      };

      // Cache for 10 minutes
      await cache.set(cacheKey, job, 600);

      // Increment view count
      await this.incrementJobViews(jobId, userId);

      return job;
    } catch (error) {
      logger.error('Get job by ID failed:', error);
      throw error;
    }
  }

  // Search jobs
  async searchJobs(params: SearchJobsRequest, userId?: string): Promise<PaginatedResponse<JobWithDetails>> {
    try {
      const {
        query,
        location,
        remoteType,
        employmentType,
        experienceLevel,
        salaryMin,
        salaryMax,
        skills,
        companyId,
        companySize,
        industry,
        isUrgent,
        isFeatured,
        postedSince,
        limit = 20,
        offset = 0,
        sortBy = 'relevance',
        sortOrder = 'desc',
      } = params;

      let queryBuilder = db('jobs')
        .leftJoin('companies', 'jobs.company_id', 'companies.id')
        .where('jobs.status', 'active');

      // Text search
      if (query) {
        queryBuilder = queryBuilder.where(function() {
          this.whereILike('jobs.title', `%${query}%`)
              .orWhereILike('jobs.description', `%${query}%`)
              .orWhereILike('companies.name', `%${query}%`);
        });
      }

      // Location filter
      if (location) {
        queryBuilder = queryBuilder.whereRaw(
          "jobs.location->>'city' ILIKE ? OR jobs.location->>'state' ILIKE ? OR jobs.location->>'country' ILIKE ?",
          [`%${location}%`, `%${location}%`, `%${location}%`]
        );
      }

      // Remote type filter
      if (remoteType && remoteType.length > 0) {
        queryBuilder = queryBuilder.whereIn('jobs.remote_type', remoteType);
      }

      // Employment type filter
      if (employmentType && employmentType.length > 0) {
        queryBuilder = queryBuilder.whereIn('jobs.employment_type', employmentType);
      }

      // Experience level filter
      if (experienceLevel && experienceLevel.length > 0) {
        queryBuilder = queryBuilder.whereIn('jobs.experience_level', experienceLevel);
      }

      // Salary filter
      if (salaryMin !== undefined) {
        queryBuilder = queryBuilder.where('jobs.salary_min', '>=', salaryMin);
      }
      if (salaryMax !== undefined) {
        queryBuilder = queryBuilder.where('jobs.salary_max', '<=', salaryMax);
      }

      // Skills filter
      if (skills && skills.length > 0) {
        queryBuilder = queryBuilder.whereRaw(
          'jobs.required_skills && ?::uuid[]',
          [skills]
        );
      }

      // Company filter
      if (companyId) {
        queryBuilder = queryBuilder.where('jobs.company_id', companyId);
      }

      // Company size filter
      if (companySize && companySize.length > 0) {
        queryBuilder = queryBuilder.whereIn('companies.company_size', companySize);
      }

      // Industry filter
      if (industry && industry.length > 0) {
        queryBuilder = queryBuilder.whereIn('companies.industry', industry);
      }

      // Urgent filter
      if (isUrgent !== undefined) {
        queryBuilder = queryBuilder.where('jobs.is_urgent', isUrgent);
      }

      // Featured filter
      if (isFeatured !== undefined) {
        queryBuilder = queryBuilder.where('jobs.is_featured', isFeatured);
      }

      // Posted since filter
      if (postedSince) {
        const since = new Date();
        switch (postedSince) {
          case 'day':
            since.setDate(since.getDate() - 1);
            break;
          case 'week':
            since.setDate(since.getDate() - 7);
            break;
          case 'month':
            since.setMonth(since.getMonth() - 1);
            break;
        }
        queryBuilder = queryBuilder.where('jobs.created_at', '>=', since);
      }

      // Sorting
      switch (sortBy) {
        case 'date':
          queryBuilder = queryBuilder.orderBy('jobs.created_at', sortOrder);
          break;
        case 'salary':
          queryBuilder = queryBuilder.orderBy('jobs.salary_max', sortOrder);
          break;
        case 'company':
          queryBuilder = queryBuilder.orderBy('companies.name', sortOrder);
          break;
        default:
          // Relevance: featured first, then urgent, then by date
          queryBuilder = queryBuilder
            .orderBy('jobs.is_featured', 'desc')
            .orderBy('jobs.is_urgent', 'desc')
            .orderBy('jobs.created_at', 'desc');
      }

      // Get total count
      const totalQuery = queryBuilder.clone()
        .clearSelect()
        .clearOrder()
        .count('DISTINCT jobs.id as count');
      const [{ count }] = await totalQuery;
      const total = parseInt(count as string);

      // Get paginated results
      const jobs = await queryBuilder
        .select([
          'jobs.*',
          'companies.name as company_name',
          'companies.slug as company_slug',
          'companies.logo_url as company_logo_url',
          'companies.industry as company_industry',
          'companies.company_size',
          'companies.rating as company_rating',
        ])
        .limit(limit)
        .offset(offset);

      // Format jobs with details
      const jobsWithDetails = await Promise.all(
        jobs.map(async (job) => {
          const requiredSkills = await db('skills')
            .whereIn('id', job.required_skills || [])
            .select('*');

          const preferredSkills = await db('skills')
            .whereIn('id', job.preferred_skills || [])
            .select('*');

          return {
            ...job,
            company: {
              id: job.company_id,
              name: job.company_name,
              slug: job.company_slug,
              logo_url: job.company_logo_url,
              industry: job.company_industry,
              company_size: job.company_size,
              rating: job.company_rating,
            } as Company,
            required_skills_details: requiredSkills,
            preferred_skills_details: preferredSkills,
            is_saved: userId ? await this.isJobSaved(userId, job.id) : false,
            is_applied: userId ? await this.hasUserApplied(userId, job.id) : false,
          } as JobWithDetails;
        })
      );

      return {
        data: jobsWithDetails,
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
      logger.error('Search jobs failed:', error);
      throw error;
    }
  }

  // Apply to job
  async applyToJob(userId: string, data: ApplyToJobRequest): Promise<JobApplication> {
    try {
      // Check if job exists and is active
      const job = await db('jobs')
        .where('id', data.jobId)
        .where('status', 'active')
        .first();

      if (!job) {
        throw new NotFoundError('Job');
      }

      // Check if user already applied
      const existingApplication = await db('job_applications')
        .where('job_id', data.jobId)
        .where('user_id', userId)
        .first();

      if (existingApplication) {
        throw new ValidationError('You have already applied to this job');
      }

      // Check application deadline
      if (job.application_deadline && new Date() > new Date(job.application_deadline)) {
        throw new ValidationError('Application deadline has passed');
      }

      // Create application
      const [application] = await db('job_applications')
        .insert({
          job_id: data.jobId,
          user_id: userId,
          resume_url: data.resumeUrl,
          cover_letter: data.coverLetter,
          screening_answers: data.screeningAnswers || [],
        })
        .returning('*');

      // Increment application count
      await db('jobs')
        .where('id', data.jobId)
        .increment('applications_count', 1);

      // Invalidate job cache
      await cache.del(`job:${data.jobId}`);

      logger.info('Job application submitted', {
        jobId: data.jobId,
        userId,
        applicationId: application.id,
      });

      return application;
    } catch (error) {
      logger.error('Apply to job failed:', error);
      throw error;
    }
  }

  // Update job
  async updateJob(jobId: string, userId: string, data: UpdateJobRequest): Promise<Job> {
    try {
      // Check if job exists and user owns it
      const job = await db('jobs')
        .where('id', jobId)
        .where('posted_by', userId)
        .first();

      if (!job) {
        throw new NotFoundError('Job or insufficient permissions');
      }

      // Update job
      const [updatedJob] = await db('jobs')
        .where('id', jobId)
        .update({
          ...data,
          updated_at: new Date(),
        })
        .returning('*');

      // Invalidate cache
      await cache.del(`job:${jobId}`);

      logger.info('Job updated', { jobId, userId });

      return updatedJob;
    } catch (error) {
      logger.error('Update job failed:', error);
      throw error;
    }
  }

  // Delete job
  async deleteJob(jobId: string, userId: string): Promise<void> {
    try {
      const deleted = await db('jobs')
        .where('id', jobId)
        .where('posted_by', userId)
        .update({ status: 'closed' });

      if (!deleted) {
        throw new NotFoundError('Job or insufficient permissions');
      }

      // Invalidate cache
      await cache.del(`job:${jobId}`);

      logger.info('Job deleted', { jobId, userId });
    } catch (error) {
      logger.error('Delete job failed:', error);
      throw error;
    }
  }

  // Helper methods
  private async isJobSaved(userId: string, jobId: string): Promise<boolean> {
    const saved = await db('saved_jobs')
      .where('user_id', userId)
      .where('job_id', jobId)
      .first();
    return !!saved;
  }

  private async hasUserApplied(userId: string, jobId: string): Promise<boolean> {
    const application = await db('job_applications')
      .where('user_id', userId)
      .where('job_id', jobId)
      .first();
    return !!application;
  }

  private async incrementJobViews(jobId: string, userId?: string): Promise<void> {
    try {
      // Record view
      await db('job_views').insert({
        job_id: jobId,
        user_id: userId,
        viewed_at: new Date(),
      });

      // Increment view count
      await db('jobs')
        .where('id', jobId)
        .increment('views_count', 1);
    } catch (error) {
      // Don't throw on view tracking errors
      logger.warn('Failed to track job view:', error);
    }
  }
}