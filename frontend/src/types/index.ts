export type Role = 'Admin' | 'Client';
export type ProjectStatus = 'active'| 'completed' | 'on_hold' | 'cancelled';
export interface User {
    id: number;
    email: string;
    name: string;
    role: Role;
    createdAt: string; // ISO Date string
    updatedAt: string; // ISO Date string
    clientId?: number; // Optional, used for Client role mapping
}
export interface Project {
    id: number;
    name: string;
    description: string;
    status: ProjectStatus;
    createdAt: string;
    updatedAt: string;
    // Relations:
    clientId: number; // The ID of the User who is the client contact
    client?: User;     // Optionally included when fetching relations
    comments?: Comment[]; // Optionally included when fetching relations
}

export interface Comment {
    id: number;
    content: string;
    createdAt: string;
    // Relations:
    userId: number;
    user: { // Only include the data you send back (user's name/role)
        id: number;
        name: string;
        role: Role;
    };
    projectId: number;
}

// Used for POST /api/auth/login and POST /api/auth/register
export interface AuthResponse {
    token: string;
    user: User;
}

// Used for GET /api/dashboard (Admin View)
export interface AdminDashboardData {
    totalProjects: number;
    statusCounts: Record<string, number>; // { active: 10, completed: 5, ... }
    recentProjects: Pick<Project, 'id' | 'name' | 'status' | 'createdAt'>[];
}

// Used for GET /api/dashboard (Client View)
export interface ClientDashboardData {
    totalAssignedProjects: number;
    statusCounts: Record<string, number>;
    activeProjects: Project[];
}