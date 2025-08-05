import { Router } from 'express';
import { asyncHandler } from '@/middleware/errorHandler';
import { optionalAuthMiddleware } from '@/middleware/auth';

const router = Router();

// Public skills routes
router.get('/', optionalAuthMiddleware, asyncHandler(async (req, res) => {
  res.json({
    success: true,
    data: [],
    message: 'Skills endpoint - coming soon',
  });
}));

router.get('/trending', optionalAuthMiddleware, asyncHandler(async (req, res) => {
  res.json({
    success: true,
    data: [],
    message: 'Trending skills endpoint - coming soon',
  });
}));

export default router;