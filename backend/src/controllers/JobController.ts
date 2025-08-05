import { Request, Response } from 'express';
import { JobService } from '@/services/JobService';
import { logger } from '@/utils/logger';
import { MetricsService } from '@/middleware/metrics';
import { ValidationError, UnauthorizedError } from '@/middleware/errorHandler';
import type { 
  CreateJobRequest, 
  UpdateJobRequest, 
  SearchJobsRequest, 
  ApplyToJobRequest 
} from '@/types/api';

export class JobController {
  private jobService = new JobService();

  // Create new job posting
  async createJob(req: Request, res: Response): Promise<void> {
    try {
      if (!req.user?.userId) {
        throw new UnauthorizedError('User not authenticated');
      }

      const data: CreateJobRequest = req.body;

      // Validate required fields
      if (!data.title || !data.description || !data.companyId) {
        throw new ValidationError('Title, description, and company ID are required');
      }

      if (!data.employmentType || !data.remoteType || !data.experienceLevel) {
        throw new ValidationError('Employment type, remote type, and experience level are required');
      }

      if (!data.requiredSkills || data.requiredSkills.length === 0) {
        throw new ValidationError('At least one required skill must be specified');
      }

      const job = await this.jobService.createJob(req.user.userId, data);

      // Record metrics
      MetricsService.recordJobApplication(data.companyId, data.employmentType);

      logger.info('Job created successfully', {
        jobId: job.id,
        userId: req.user.userId,
        companyId: data.companyId,
      });

      res.status(201).json({
        success: true,
        data: job,
        message: 'Job created successfully',
      });
    } catch (error) {
      logger.error('Create job failed:', error);
      throw error;
    }
  }

  // Get job by ID
  async getJobById(req: Request, res: Response): Promise<void> {
    try {
      const { jobId } = req.params;
      const userId = req.user?.userId;

      if (!jobId) {
        throw new ValidationError('Job ID is required');
      }

      const job = await this.jobService.getJobById(jobId, userId);

      // Record view metrics
      MetricsService.recordJobView(jobId, req.user?.userType || 'anonymous');

      res.json({
        success: true,
        data: job,
        message: 'Job retrieved successfully',
      });
    } catch (error) {
      logger.error('Get job by ID failed:', error);
      throw error;
    }
  }

  // Search jobs
  async searchJobs(req: Request, res: Response): Promise<void> {
    try {
      const params: SearchJobsRequest = {
        query: req.query.query as string,
        location: req.query.location as string,
        remoteType: req.query.remoteType as string[],
        employmentType: req.query.employmentType as string[],
        experienceLevel: req.query.experienceLevel as string[],
        salaryMin: req.query.salaryMin ? parseInt(req.query.salaryMin as string) : undefined,
        salaryMax: req.query.salaryMax ? parseInt(req.query.salaryMax as string) : undefined,
        skills: req.query.skills as string[],
        companyId: req.query.companyId as string,
        companySize: req.query.companySize as string[],
        industry: req.query.industry as string[],
        isUrgent: req.query.isUrgent === 'true',
        isFeatured: req.query.isFeatured === 'true',
        postedSince: req.query.postedSince as 'day' | 'week' | 'month',
        limit: req.query.limit ? parseInt(req.query.limit as string) : 20,
        offset: req.query.offset ? parseInt(req.query.offset as string) : 0,
        sortBy: req.query.sortBy as 'relevance' | 'date' | 'salary' | 'company',
        sortOrder: req.query.sortOrder as 'asc' | 'desc',
      };

      const result = await this.jobService.searchJobs(params, req.user?.userId);

      res.json({
        success: true,
        data: result.data,
        pagination: result.pagination,
        message: 'Jobs retrieved successfully',
      });
    } catch (error) {
      logger.error('Search jobs failed:', error);
      throw error;
    }
  }

  // Update job
  async updateJob(req: Request, res: Response): Promise<void> {
    try {
      if (!req.user?.userId) {
        throw new UnauthorizedError('User not authenticated');
      }

      const { jobId } = req.params;
      const data: UpdateJobRequest = req.body;

      if (!jobId) {
        throw new ValidationError('Job ID is required');
      }

      const job = await this.jobService.updateJob(jobId, req.user.userId, data);

      logger.info('Job updated successfully', {
        jobId,
        userId: req.user.userId,
      });

      res.json({
        success: true,
        data: job,
        message: 'Job updated successfully',
      });
    } catch (error) {
      logger.error('Update job failed:', error);
      throw error;
    }
  }

  // Delete job
  async deleteJob(req: Request, res: Response): Promise<void> {
    try {
      if (!req.user?.userId) {
        throw new UnauthorizedError('User not authenticated');
      }

      const { jobId } = req.params;

      if (!jobId) {
        throw new ValidationError('Job ID is required');
      }

      await this.jobService.deleteJob(jobId, req.user.userId);

      logger.info('Job deleted successfully', {
        jobId,
        userId: req.user.userId,
      });

      res.json({
        success: true,
        message: 'Job deleted successfully',
      });
    } catch (error) {
      logger.error('Delete job failed:', error);
      throw error;
    }
  }

  // Apply to job
  async applyToJob(req: Request, res: Response): Promise<void> {
    try {
      if (!req.user?.userId) {
        throw new UnauthorizedError('User not authenticated');
      }

      const { jobId } = req.params;
      const data: ApplyToJobRequest = {
        jobId,
        resumeUrl: req.body.resumeUrl,
        coverLetter: req.body.coverLetter,
        screeningAnswers: req.body.screeningAnswers,
      };

      if (!jobId) {
        throw new ValidationError('Job ID is required');
      }

      const application = await this.jobService.applyToJob(req.user.userId, data);

      // Record metrics
      MetricsService.recordJobApplication(jobId, 'application');

      logger.info('Job application submitted', {
        jobId,
        userId: req.user.userId,
        applicationId: application.id,
      });

      res.status(201).json({
        success: true,
        data: application,
        message: 'Application submitted successfully',
      });
    } catch (error) {
      logger.error('Apply to job failed:', error);
      throw error;
    }
  }

  // Get job applications (for recruiters)
  async getJobApplications(req: Request, res: Response): Promise<void> {
    try {
      if (!req.user?.userId) {
        throw new UnauthorizedError('User not authenticated');
      }

      const { jobId } = req.params;

      if (!jobId) {
        throw new ValidationError('Job ID is required');
      }

      // TODO: Implement get job applications
      // This would fetch all applications for a specific job
      // Only accessible by the job poster or admins

      res.json({
        success: true,
        data: [],
        message: 'Job applications retrieved successfully',
      });
    } catch (error) {
      logger.error('Get job applications failed:', error);
      throw error;
    }
  }

  // Save job
  async saveJob(req: Request, res: Response): Promise<void> {
    try {
      if (!req.user?.userId) {
        throw new UnauthorizedError('User not authenticated');
      }

      const { jobId } = req.params;
      const { folder = 'default', notes } = req.body;

      if (!jobId) {
        throw new ValidationError('Job ID is required');
      }

      // TODO: Implement save job functionality
      
      logger.info('Job saved', {
        jobId,
        userId: req.user.userId,
        folder,
      });

      res.json({
        success: true,
        message: 'Job saved successfully',
      });
    } catch (error) {
      logger.error('Save job failed:', error);
      throw error;
    }
  }

  // Unsave job
  async unsaveJob(req: Request, res: Response): Promise<void> {
    try {
      if (!req.user?.userId) {
        throw new UnauthorizedError('User not authenticated');
      }

      const { jobId } = req.params;

      if (!jobId) {
        throw new ValidationError('Job ID is required');
      }

      // TODO: Implement unsave job functionality

      logger.info('Job unsaved', {
        jobId,
        userId: req.user.userId,
      });

      res.json({
        success: true,
        message: 'Job unsaved successfully',
      });
    } catch (error) {
      logger.error('Unsave job failed:', error);
      throw error;
    }
  }
}