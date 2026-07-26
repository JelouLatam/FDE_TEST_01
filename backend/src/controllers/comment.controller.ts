import { Response, NextFunction } from 'express';
import { AuthenticatedRequest } from '../middleware/types';
import * as commentService from '../services/comment.service';

// Utility to parse project ID
const getProjectId = (req: AuthenticatedRequest) => {
    const projectId = parseInt(req.params.id);
    if (isNaN(projectId)) {
        throw new Error('Invalid Project ID format.');
    }
    return projectId;
};

// GET /api/projects/:id/comments
export const listComments = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    if (!req.user) return res.status(401).json({ message: 'Authentication required.' });
   
    try {
        const projectId = getProjectId(req);

        const comments = await commentService.findCommentsByProjectId(
            projectId,
            req.user.role,
            req.user.id
        );

        res.status(200).json({ comments });

    } catch (error) {
        if (error instanceof Error && error.message.includes('access denied')) {
            return res.status(404).json({ message: 'Project not found or access denied.' });
        }
        next(error);
    }
};

// POST /api/projects/:id/comments
export const addComment = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    if (!req.user) return res.status(401).json({ message: 'Authentication required.' });
   
    const { content } = req.body;
   
    if (!content || typeof content !== 'string' || content.trim().length === 0) {
        return res.status(400).json({ message: 'Comment content cannot be empty.' });
    }

    try {
        const projectId = getProjectId(req);
        const userId = req.user.id;
       
        const newComment = await commentService.addCommentToProject(
            projectId,
            userId,
            content,
            req.user.role
        );

        res.status(201).json({
            message: 'Comment added successfully.',
            comment: newComment
        });

    } catch (error) {
        if (error instanceof Error && error.message.includes('permission to comment')) {
            return res.status(403).json({ message: error.message });
        }
        next(error);
    }
};