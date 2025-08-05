import { Router } from 'express';
import { JobController } from '@/controllers/JobController';
import { asyncHandler } from '@/middleware/errorHandler';
import { authMiddleware, optionalAuthMiddleware, requireRecruiter } from '@/middleware/auth';

const router = Router();
const jobController = new JobController();

// Public job routes (no auth required)
router.get('/', optionalAuthMiddleware, asyncHandler(jobController.searchJobs.bind(jobController)));
router.get('/:jobId', optionalAuthMiddleware, asyncHandler(jobController.getJobById.bind(jobController)));

// Protected job routes (auth required)
router.post('/', authMiddleware, requireRecruiter, asyncHandler(jobController.createJob.bind(jobController)));
router.put('/:jobId', authMiddleware, asyncHandler(jobController.updateJob.bind(jobController)));
router.delete('/:jobId', authMiddleware, asyncHandler(jobController.deleteJob.bind(jobController)));

// Job application routes
router.post('/:jobId/apply', authMiddleware, asyncHandler(jobController.applyToJob.bind(jobController)));
router.get('/:jobId/applications', authMiddleware, requireRecruiter, asyncHandler(jobController.getJobApplications.bind(jobController)));

// Job management routes
router.post('/:jobId/save', authMiddleware, asyncHandler(jobController.saveJob.bind(jobController)));
router.delete('/:jobId/save', authMiddleware, asyncHandler(jobController.unsaveJob.bind(jobController)));

export default router;