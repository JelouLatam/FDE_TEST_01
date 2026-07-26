import { Request, Response, NextFunction } from 'express';
import * as authService from '../services/auth.service';
import { AuthenticatedRequest } from '../middleware/types'; 
import { Role } from '@prisma/client';

// POST /api/auth/register
export const register = async (req: Request, res: Response, next: NextFunction) => {
    const { email, password, name, role } = req.body;

    // Basic input validation
    if (!email || !password || !name || !role) {
        return res.status(400).json({ message: 'Missing required fields: email, password, name, and role.' });
    }

    // Ensure role is valid
    if (role !== Role.Admin && role !== Role.Client) {
        return res.status(400).json({ message: 'Invalid role specified. Must be "Admin" or "Client".' });
    }

    try {
        const { user, token } = await authService.registerUser(email, password, name, role as Role);
       
        // Respond with token and user data
        res.status(201).json({
            message: 'Registration successful.',
            token,
            user
        });
    } catch (error) {
        // Handle service errors (e.g., user exists)
        if (error instanceof Error && error.message.includes('exists')) {
            return res.status(409).json({ message: error.message });
        }
        next(error);
    }
};

// POST /api/auth/login
export const login = async (req: Request, res: Response, next: NextFunction) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ message: 'Missing required fields: email and password.' });
    }

    try {
        const { user, token } = await authService.loginUser(email, password);

        res.status(200).json({
            message: 'Login successful.',
            token,
            user
        });
    } catch (error) {
        // Handle service errors (e.g., invalid credentials)
        if (error instanceof Error && error.message.includes('credentials')) {
            return res.status(401).json({ message: error.message });
        }
        next(error);
    }
};

// GET /api/auth/me (Requires authentication middleware)
export const getCurrentUser = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    // The JWT authentication middleware will have run and attached req.user
    if (!req.user) {
        return res.status(401).json({ message: 'User not authenticated.' });
    }

    try {
        const user = await authService.findUserById(req.user.id);

        res.status(200).json({ user });
    } catch (error) {
        next(error);
    }
};