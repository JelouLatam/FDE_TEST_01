
import { Router } from 'express';
import { authenticate } from '../middleware/authenticate';
import { getClientUsers } from '../controllers/user.controller';

const router = Router();

// GET /api/users/clients - Protected, Admin-only list of client users
router.get('/clients', authenticate, getClientUsers);

export default router;