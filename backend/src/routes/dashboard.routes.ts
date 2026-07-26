import { Router } from 'express';
import * as dashboardController from '../controllers/dashboard.controller';
import { authenticate } from '../middleware/authenticate';

const router = Router();

// Protected route. The controller handles the role differentiation.
router.get('/',
    authenticate,
    dashboardController.getDashboardData
);

export default router;
