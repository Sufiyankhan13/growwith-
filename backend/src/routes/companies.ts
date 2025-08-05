import { Router } from 'express';
import { asyncHandler } from '@/middleware/errorHandler';
import { authMiddleware, optionalAuthMiddleware } from '@/middleware/auth';

const router = Router();

// Public company routes
router.get('/', optionalAuthMiddleware, asyncHandler(async (req, res) => {
  res.json({
    success: true,
    data: [],
    message: 'Companies endpoint - coming soon',
  });
}));

router.get('/:companyId', optionalAuthMiddleware, asyncHandler(async (req, res) => {
  res.json({
    success: true,
    data: null,
    message: 'Company details endpoint - coming soon',
  });
}));

export default router;