import { Request, Response } from 'express';
import { fetchDashboardDataService } from '../services/dashboard.service';

/**
 * Main handler for fetching dashboard data based on the authenticated user's role.
 */
export const getDashboardData = async (req: Request, res: Response) => {
    // User data injected by the authenticate middleware
    const user = (req as any).user;

    if (!user || !user.role || !user.id) {
        return res.status(401).json({ message: 'Authentication required.' });
    }

    try {
        const dashboardData = await fetchDashboardDataService(user.role, user.id);
       
        // Return the structured response
        return res.json(dashboardData);

    } catch (error) {
        console.error('Error in getDashboardData:', error);
        return res.status(500).json({ message: 'Failed to retrieve dashboard data due to a server error.',
            error: error
         });
    }
};