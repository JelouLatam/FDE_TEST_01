import axios from 'axios';
import {type  Project, type Comment } from '../types/backend';

const API_URL = import.meta.env.VITE_API_URL;
interface ProjectDetailResponse {
    project: Project;
}

interface CommentData {
    content: string;
}

interface ProjectData {
    name: string;
    description: string;
    status?: string; // Optional, defaults to 'active'
    clientId: number;
}
const getConfig = (token: string) => ({
    headers: { Authorization: `Bearer ${token}` },
});

export const fetchProjectDetails = async (projectId: number, token: string): Promise<Project> => {
    const url = `${API_URL}/projects/${projectId}`;

    try {
        const response = await axios.get<ProjectDetailResponse>(url, getConfig(token));
        // The Project type now includes the comments and client details due to the backend include
        return response.data.project;
    } catch (error) {
        if (axios.isAxiosError(error) && error.response) {
             throw new Error(error.response.data.message || "Failed to fetch project details.");
        }
        throw new Error('Could not connect to the project server.');
    }
};


export const createProject = async (projectData: ProjectData, token: string): Promise<Project> => {
    const url = `${API_URL}/projects`;

    try {
        const response = await axios.post<Project>(url, projectData, getConfig(token));
        return response.data;
    } catch (error) {
        if (axios.isAxiosError(error) && error.response) {
             throw new Error(error.response.data.message || "Failed to create the project.");
        }
        throw new Error('Could not connect to the server to create the project.');
    }
};


export const updateProject = async (projectId: number, projectData: ProjectData, token: string): Promise<Project> => {
    const url = `${API_URL}/projects/${projectId}`;

    try {
        const response = await axios.put<Project>(url, projectData, getConfig(token));
        return response.data;
    } catch (error) {
        if (axios.isAxiosError(error) && error.response) {
             throw new Error(error.response.data.message || "Failed to Update project.");
        }
        throw new Error('Could not connect to the server to post comment.');
    }
};
export const postProjectComment = async (projectId: number, commentData: CommentData, token: string): Promise<Comment> => {
    const url = `${API_URL}/projects/${projectId}/comments`;

    try {
        const response = await axios.post<Comment>(url, commentData, getConfig(token));
        return response.data;
    } catch (error) {
        if (axios.isAxiosError(error) && error.response) {
             throw new Error(error.response.data.message || "Failed to post comment.");
        }
        throw new Error('Could not connect to the server to post comment.');
    }
};