import { Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { AuthenticatedRequest, JwtPayload } from './types'; // Import our custom types

const JWT_SECRET = process.env.JWT_SECRET as string;

/**
 * Middleware to verify JWT, ensuring the user is logged in.
 * Attaches the user payload (id, role, clientId) to req.user.
 */
export const authenticate = (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    const authHeader = req.headers.authorization;

    // 1. Check for token presence
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ message: 'Authentication required. Token missing or malformed.' });
    }

    const token = authHeader.split(' ')[1];

    try {
        // 2. Verify and decode the token
        const decoded = jwt.verify(token, JWT_SECRET) as JwtPayload;

        // 3. Attach the decoded user payload to the request
        req.user = decoded;
       
        next();
    } catch (error) {
        // Handle token expiration, invalid signature, etc.
        console.error("JWT Verification Error:", error);
        return res.status(403).json({ message: 'Invalid or expired token.' });
    }
};