import { Router } from 'express';
import { UserController } from '@/controllers/UserController';
import { asyncHandler } from '@/middleware/errorHandler';
import { authMiddleware, requireOwnership } from '@/middleware/auth';

const router = Router();
const userController = new UserController();

// User profile routes
router.get('/search', authMiddleware, asyncHandler(userController.searchUsers.bind(userController)));
router.get('/:userId', authMiddleware, asyncHandler(userController.getUserById.bind(userController)));
router.put('/:userId/profile', authMiddleware, requireOwnership('userId'), asyncHandler(userController.updateProfile.bind(userController)));

// User skills routes
router.get('/:userId/skills', authMiddleware, asyncHandler(userController.getUserSkills.bind(userController)));
router.post('/:userId/skills', authMiddleware, requireOwnership('userId'), asyncHandler(userController.addUserSkill.bind(userController)));
router.put('/:userId/skills/:skillId', authMiddleware, requireOwnership('userId'), asyncHandler(userController.updateUserSkill.bind(userController)));
router.delete('/:userId/skills/:skillId', authMiddleware, requireOwnership('userId'), asyncHandler(userController.removeUserSkill.bind(userController)));

// User experience routes
router.get('/:userId/experience', authMiddleware, asyncHandler(userController.getUserExperience.bind(userController)));
router.get('/:userId/education', authMiddleware, asyncHandler(userController.getUserEducation.bind(userController)));
router.get('/:userId/certifications', authMiddleware, asyncHandler(userController.getUserCertifications.bind(userController)));

export default router;