import api from '@/lib/axios';
import { Project } from '@/types';

export const projectsService = {
  getAll: async (page = 1, limit = 10) => {
    const { data } = await api.get(`/projects?page=${page}&limit=${limit}`);
    return data;
  },
  getOne: async (id: string) => {
    const { data } = await api.get(`/projects/${id}`);
    return data;
  },
  create: async (projectData: any) => {
    const { data } = await api.post('/projects', projectData);
    return data;
  },
  update: async (id: string, projectData: any) => {
    const { data } = await api.put(`/projects/${id}`, projectData);
    return data;
  },
  delete: async (id: string) => {
    const { data } = await api.delete(`/projects/${id}`);
    return data;
  },
};
