import { PrismaClient, Role, ProjectStatus } from '@prisma/client';

const prisma = new PrismaClient();

/**
 * Fetches dashboard data tailored to the user's role.
 * Includes necessary project data, ensuring client name is included for display.
 */
export const fetchDashboardDataService = async (userRole: Role, userId: number) => {
   
    // Base configuration for project data retrieval
    const projectSelectConfig = {
        id: true,
        name: true,
        description: true,
        status: true,
        createdAt: true,
        clientId: false,
        updatedAt: false,
        comments: false,
        _count: true,
        // CRITICAL: Include the client relationship, selecting only the name/email needed
        client: {
            select: {
                id: true,
                name: true,
                email: true,
            },
        },
    };
   
    // --- 1. Admin Logic ---
    if (userRole === Role.Admin) {
        const totalProjects = await prisma.project.count();
        const activeProjects = await prisma.project.count({ where: { status: ProjectStatus.active } });
        const totalClients = await prisma.user.count({ where: { role: Role.Client } });

        // Fetch recent projects for the dashboard table
        const recentProjects = await prisma.project.findMany({
            orderBy: { createdAt: 'desc' },
            take: 10,
            select: projectSelectConfig,
        });

        return {
            role: Role.Admin,
            data: {
                totalProjects,
                activeProjects,
                totalClients,
                recentProjects,
            }
        };
    }
   
    // --- 2. Client Logic ---
    else if (userRole === Role.Client) {
       
        // Filter projects strictly by the logged-in client's ID
        const clientProjectWhere = { clientId: userId };

        const totalAssignedProjects = await prisma.project.count({ where: clientProjectWhere });
       
        // Fetch all assigned projects to calculate active/completed on the frontend
        const allAssignedProjects = await prisma.project.findMany({
            where: clientProjectWhere,
            orderBy: { createdAt: 'desc' },
            select: projectSelectConfig,
        });

        return {
            role: Role.Client,
            data: {
                totalAssignedProjects,
                activeProjects: allAssignedProjects, // Frontend will filter these by status
            }
        };
    }

    // Default return for unknown roles (shouldn't happen with JWT roles)
    return { role: userRole, data: {} };
};