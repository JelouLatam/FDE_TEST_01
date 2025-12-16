import { Response, NextFunction } from 'express';
import { AuthenticatedRequest } from './types';
import { Role } from '@prisma/client';

/**
 * Higher-order function to create role-based authorization middleware.
 * @param requiredRoles An array of roles ('Admin', 'Client') that are allowed access.
 * @returns An Express middleware function.
 */
export const authorize = (requiredRoles: Role[]) => {
    return (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
        // Ensure authentication middleware ran first
        if (!req.user || !req.user.role) {
            // Should be caught by the authenticate middleware, but good as a safety net
            return res.status(403).json({ message: 'User role context missing. Unauthorized.' });
        }

        const userRole = req.user.role;

        // Check if the user's role is included in the list of allowed roles
        if (requiredRoles.includes(userRole)) {
            // Role is authorized
            next();
        } else {
            // Role is unauthorized for this specific resource
            res.status(403).json({ message: 'Access denied. Insufficient permissions for this resource.' });
        }
    };
};