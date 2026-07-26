export type Role = 'Admin' | 'Client';
export type ProjectStatus = 'active'| 'completed' | 'on_hold' | 'cancelled';
export interface ClientContact {
    id: number;
    email: string;
    name: string;
    role?: Role;
}
export interface User {
    id: number;
    email: string;
    name: string;
    role: Role;
    createdAt?: string; // ISO Date string
    updatedAt?: string; // ISO Date string
    clientId?: number; // Optional, used for Client role mapping
}
export interface Project {
    id: number;
    name: string;
    description: string;
    status: ProjectStatus;
    createdAt?: string;
    updatedAt?: string;
    // Relations:
    clientId: number; // The ID of the User who is the client contact
    client?: ClientContact;     // Optionally included when fetching relations
    comments?: Comment[]; // Optionally included when fetching relations
}

export interface Comment {
    id: number;
    content: string;
    createdAt: string;
    // Relations:
    userId: number;
    user?: ClientContact;
    projectId: number;
}
export interface AuthUser  extends User {}
// Used for POST /api/auth/login and POST /api/auth/register
export interface AuthResponse {
    token: string;
    user: User;
}

/// 1. Admin Dashboard Data
export interface AdminDashboardData {
    totalProjects: number;
    activeProjects: number; // Count
    totalClients: number; // Count
    recentProjects: Project[]; // List of projects with client data included
}

// 2. Client Dashboard Data
export interface ClientDashboardData {
    totalAssignedProjects: number;
    activeProjects: Project[]; // Full list of assigned projects for client-side filtering
}

// Unified API Response
export interface DashboardResponse {
    role: Role;
    data: AdminDashboardData | ClientDashboardData;
}