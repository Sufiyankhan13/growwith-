import { Router } from 'express';
import { AuthController } from '@/controllers/AuthController';
import { asyncHandler } from '@/middleware/errorHandler';
import { authMiddleware } from '@/middleware/auth';

const router = Router();
const authController = new AuthController();

// Authentication routes
router.post('/register', asyncHandler(authController.register.bind(authController)));
router.post('/login', asyncHandler(authController.login.bind(authController)));
router.post('/logout', authMiddleware, asyncHandler(authController.logout.bind(authController)));
router.post('/refresh', asyncHandler(authController.refreshToken.bind(authController)));

// Password management
router.post('/forgot-password', asyncHandler(authController.forgotPassword.bind(authController)));
router.post('/reset-password', asyncHandler(authController.resetPassword.bind(authController)));
router.post('/change-password', authMiddleware, asyncHandler(authController.changePassword.bind(authController)));

// OAuth routes
router.post('/oauth/google', asyncHandler(authController.googleOAuth.bind(authController)));
router.post('/oauth/linkedin', asyncHandler(authController.linkedinOAuth.bind(authController)));
router.post('/oauth/github', asyncHandler(authController.githubOAuth.bind(authController)));

// Profile management
router.get('/me', authMiddleware, asyncHandler(authController.getProfile.bind(authController)));
router.post('/logout-all', authMiddleware, asyncHandler(authController.logoutAll.bind(authController)));

// Email verification
router.post('/verify-email', asyncHandler(authController.verifyEmail.bind(authController)));
router.post('/resend-verification', asyncHandler(authController.resendVerification.bind(authController)));

export default router;