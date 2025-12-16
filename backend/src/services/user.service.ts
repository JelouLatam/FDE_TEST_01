import prisma from '../config/prisma';
import { Project, ProjectStatus, Role } from '@prisma/client';

// Define the data shape for creating a project
interface UserClientData {
    id: number,
    name: string;
    email: string;
}



// --- 3. Client View (List Filtered) ---
export const getClientUsers = async ():Promise<UserClientData[]> => {

    const clients= await prisma.user.findMany({
        where: {
            role:  Role.Client, // Filter by the required role // SECURITY FILTER
        },
            select: {
                id: true,
                name: true,
                email: true,
            },
            orderBy: {
                name: 'asc',
            }
    });
    return clients;
};

