import { Router } from 'express';
import * as authController from '../controllers/auth.controller';
import { authenticate } from "../middleware/authenticate"; 

const router = Router();
// Public routes
router.post('/register', authController.register);
/**
 * @swagger
 * /auth/login:
 *   post:
 *     summary: Retrieve a JWT token
 *     description: Login app.
 *     responses:
 *       200:
 *         description: Ok jWT token.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 */
router.post('/login', authController.login);

// Protected route (requires valid JWT)
router.get('/me', authenticate, authController.getCurrentUser);

export default router;