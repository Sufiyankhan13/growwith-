import { Router } from 'express';
import authRoutes from './auth';
import userRoutes from './users';
import jobRoutes from './jobs';
import companyRoutes from './companies';
import skillRoutes from './skills';

const router = Router();

// API status endpoint
router.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'GrowWith API v1',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV,
  });
});

// Mount route modules
router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/jobs', jobRoutes);
router.use('/companies', companyRoutes);
router.use('/skills', skillRoutes);

export const setupRoutes = () => router;