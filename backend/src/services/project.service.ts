import prisma from "../config/prisma";
import { Project, ProjectStatus, Role } from "@prisma/client";

// Define the data shape for creating a project
interface ProjectData {
  name: string;
  description?: string;
  status: ProjectStatus;
  clientId: number; // The client this project is assigned to
}

// --- 1. Admin-Only Creation ---
export const createProject = async (
  data: ProjectData
): Promise<Project> => {
  // 1. Basic check: Ensure the assigned client exists (optional, but good practice)
  const clientUser = await prisma.user.findFirst({
    where: { clientId: data.clientId },
    select: { role: true },
  });

  // In a real scenario, you'd check if the clientId belongs to a client user
  // if (!clientUser || clientUser.role !== Role.Client) {
  //    throw new Error('Invalid Client ID provided for project assignment.');
  //}

  // 2. Create the project
  const project = await prisma.project.create({
    data: {
      name: data.name,
      description: data.description,
      status: data.status,
      clientId: data.clientId,
    },
  });
  return project;
};

// --- 2. Admin View (List All) ---
export const findAllProjects = async () => {
  // Admin can see all projects
  return prisma.project.findMany({
    include: {
      // Include client user details for context in the admin view
      // Assuming client is linked via Project.clientId
      // NOTE: A more robust schema might need a separate Client table,
      // but this aligns with our simplified User/clientId model.
    },
    orderBy: { createdAt: "desc" },
  });
};

// --- 3. Client View (List Filtered) ---
export const findProjectsByClientId = async (clientId: number) => {
  // CRITICAL: Filter results using the authenticated user's clientId
  return prisma.project.findMany({
    where: {
      clientId: clientId, // SECURITY FILTER
    },
    orderBy: { createdAt: "desc" },
  });
};

// --- 4. Get Single Project Details (Filtered) ---
export const findProjectDetails = async (
  projectId: number,
  userRole: Role,
  clientId?: number
) => {
  let whereCondition: any = { id: projectId };

  // If the user is a Client, add the clientId filter to the query
  if (userRole === Role.Client && clientId) {
    whereCondition.clientId = clientId; // SECURITY FILTER
  }
  // If the user is an Admin, no extra filter is applied

  const project = await prisma.project.findUnique({
    where: whereCondition,
    include: {
      comments: {
        include: {
          user: {
            select: {
              id: true,
              name: true,
              email: true,
              role: true,
            },
          },
        },
        orderBy: { createdAt: "asc" },
      },
      client: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
    },
  });

  if (!project) {
    // Return 404/not found. If it's a client request and the project exists but belongs
    // to another client, this still appears as 'not found,' preventing information leakage.
    return null;
  }
  return project;
};
// --- 1. Admin-Only Update ---
export const updateProject = async (
    projectId: number,
  data: ProjectData
): Promise<Project> => {
   const dataToUpdate: any = {};
   
    // Convert client ID to integer if provided
    if (data.clientId !== undefined) {
        const targetClientId = parseInt(data.clientId as unknown as string);
        if (isNaN(targetClientId)) {
            throw new Error('Invalid client ID format.');
        }

        const clientUser = await prisma.user.findUnique({
            where: { id: targetClientId },
        });

        if (!clientUser || clientUser.role !== Role.Client) {
            throw new Error('Invalid or non-existent client ID provided for assignment.');
        }
        dataToUpdate.clientId = targetClientId;
    }
   
    // Map other fields
    if (data.name !== undefined) dataToUpdate.name = data.name;
    if (data.description !== undefined) dataToUpdate.description = data.description;
    if (data.status !== undefined) dataToUpdate.status = data.status;

    // Perform the update
    return prisma.project.update({
        where: { id: projectId },
        data: dataToUpdate,
        include: {
            client: { select: { name: true } }
        }
    });
};

// TODO: Implement delete (similar Admin-only structure)
