import { Router } from 'express';
import { UserRoutes } from './UserRoutes';

const router = Router();

// API routes
router.use('/users', new UserRoutes().getRouter());

// Health check route
router.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', timestamp: new Date().toISOString() });
});

export default router;
