import { Request, Response } from 'express';
// We no longer need PrismaClient here, as it's in the service
import { getClientUsers as fetchClientsService } from '../services/user.service'; // <-- Import the service function
import { Role } from '@prisma/client';

// Note: No need to initialize prisma = new PrismaClient() here.

export const getClientUsers = async (req: Request, res: Response) => {
    const user = (req as any).user;

    // --- 1. Role Check (Remains in the controller for security) ---
    if (user.role !== Role.Admin) {
        return res.status(403).json({ message: 'Access denied. Only administrators can view the client list.' });
    }

    try {
        // --- 2. Delegate to Service Layer ---
        const clients = await fetchClientsService(); // Call the service

        return res.json(clients);

    } catch (error) {
        console.error('Error fetching client list:', error);
        // Do not expose database errors; return a generic 500
        return res.status(500).json({ message: 'Failed to retrieve client list due to a server error.' });
    }
};