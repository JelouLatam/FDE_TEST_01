import { Response, NextFunction } from 'express';
import { AuthenticatedRequest } from '../middleware/types';
import * as projectService from '../services/project.service';
import { Role, ProjectStatus } from '@prisma/client';

// POST /api/projects - Admin only
export const createProject = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    // Role check is handled by authorize(['Admin']) middleware,
    // but the controller ensures the data integrity.
    const { name, description, status, clientId } = req.body;
   
    if (!name || !description || !clientId || !status) {
        return res.status(400).json({ message: 'Missing required fields for project creation.' });
    }

    try {
        const newProject = await projectService.createProject({
            name,
            description,
            status: status as ProjectStatus,
            clientId: parseInt(clientId),
        });

        res.status(201).json({
            message: 'Project created successfully.',
            project: newProject
        });

    } catch (error) {
        next(error);
    }
};

// PUT /api/projects/:id - Admin only
export const updateProject = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    // Role check is handled by authorize(['Admin']) middleware,
    // but the controller ensures the data integrity.
    const { id } = req.params;
    const { name, description, status, clientId } = req.body;
   
    if (!name || !description || !clientId || !status) {
        return res.status(400).json({ message: 'Missing required fields for project creation.' });
    }

     if (!id || isNaN(parseInt(id))) {
        return res.status(400).json({ message: 'Invalid project ID provided.' });
    }
     const projectId = parseInt(id);
    try {
        const updatedProject = await projectService.updateProject(projectId, {
            name,
            description,
            status: status as ProjectStatus,
            clientId: parseInt(clientId)
        });

        res.status(200).json({
            message: 'Project update successfully.',
            project: updatedProject
        });

    } catch (error) {
        next(error);
    }
};
// GET /api/projects - Role-based filtering
export const listProjects = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
        if (!req.user) {
            return res.status(401).json({ message: 'Authentication failed.' });
        }

        let projects;

        if (req.user.role === Role.Admin) {
            // ADMIN PATH: Retrieve ALL projects
            projects = await projectService.findAllProjects();
        } else if (req.user.role === Role.Client) {
            // CLIENT PATH: Retrieve ONLY assigned projects
            if (!req.user.clientId) {
                return res.status(403).json({ message: 'Client ID missing from user context.' });
            }
            projects = await projectService.findProjectsByClientId(req.user.clientId);
        } else {
            return res.status(403).json({ message: 'Unsupported user role.' });
        }

        res.status(200).json({ projects });

    } catch (error) {
        next(error);
    }
};

// GET /api/projects/:id - Role-based filtering for single project
export const getProjectDetails = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    const projectId = parseInt(req.params.id);

    if (isNaN(projectId)) {
        return res.status(400).json({ message: 'Invalid Project ID format.' });
    }

    if (!req.user) {
        return res.status(401).json({ message: 'Authentication failed.' });
    }

    try {
        const project = await projectService.findProjectDetails(
            projectId,
            req.user.role,
            req.user.clientId
        );

        if (!project) {
            return res.status(404).json({ message: 'Project not found.' });
        }

        res.status(200).json({ project });

    } catch (error) {
        next(error);
    }
};