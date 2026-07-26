import prisma from '../config/prisma';
import { Comment, Role } from '@prisma/client';

// Helper function to check if a user is authorized to interact with a project
// Used for both adding and listing comments.
const checkProjectAccess = async (projectId: number, userId: number, userRole: Role): Promise<boolean> => {
    if (userRole === Role.Admin) {
        // Admins can always access any project
        return true;
    }

    if (userRole === Role.Client && userId) {
        // Clients can only access projects assigned to their clientId
        const project = await prisma.project.findUnique({
            where: {
                id: projectId,
                clientId: userId, // CRITICAL SECURITY CHECK
            },
        });
        return !!project; // Returns true if project is found and assigned to client
    }
   
    // Default to false for unhandled roles or missing client ID
    return false;
};

// --- 1. List Comments ---
export const findCommentsByProjectId = async (projectId: number, userRole: Role, clientId: number) => {
    // We reuse the access check to ensure the user can even *view* the project's comments
    const hasAccess = await checkProjectAccess(projectId, clientId, userRole);
   
    if (!hasAccess) {
        throw new Error('Project not found or access denied.');
    }

    // Fetch comments along with the user's name for display
    return prisma.comment.findMany({
        where: { projectId },
        include: {
            user: {
                select: {
                    id: true,
                    name: true,
                    role: true
                },
            },
        },
        orderBy: { createdAt: 'asc' },
    });
};

// --- 2. Add Comment ---
export const addCommentToProject = async (projectId: number, userId: number, content: string, userRole: Role): Promise<Comment> => {
   
    // Check if the user is authorized to comment on this specific project
    const hasAccess = await checkProjectAccess(projectId, userId, userRole);

    if (!hasAccess) {
        throw new Error('Project not found or you do not have permission to comment.');
    }

    // Create the new comment
    return prisma.comment.create({
        data: {
            projectId: projectId,
            userId: userId,
            content: content,
        },
        include: {
            user: {
                select: {
                    id: true,
                    name: true,
                    role: true
                },
            },
        },
    });
};