import { Router } from 'express';
import * as projectController from '../controllers/project.controller';
import * as commentController from '../controllers/comment.controller';
import { authenticate } from '../middleware/authenticate';
import { authorize } from '../middleware/authorize';
import { Role } from '@prisma/client';

const router = Router();

// 1. List Projects (Role-based filtering handled by controller)
router.get('',
    authenticate,
    projectController.listProjects
);

// 2. Get Single Project Details (Role-based filtering handled by service)
router.get('/:id',
    authenticate,
    projectController.getProjectDetails
);

// 3. Create Project (Admin Only)
router.post('',
    authenticate,
    authorize([Role.Admin]),
    projectController.createProject
);

// 4. Update Project (Admin Only)
router.put('/:id',
    authenticate,
    authorize([Role.Admin]),
    projectController.updateProject
);

// 5. Delete Project (Admin Only)
router.delete('/:id',
    authenticate,
    authorize([Role.Admin]),
    projectController.createProject
   // projectController.deleteProject // Need to implement delete logic
);
//Comments
// List comments (requires authentication, filtering handled by service)
router.get('/:id/comments',
    authenticate,
    commentController.listComments
);

// Add comment (requires authentication, permission check handled by service)
router.post('/:id/comments',
    authenticate,
    commentController.addComment
);
export default router;