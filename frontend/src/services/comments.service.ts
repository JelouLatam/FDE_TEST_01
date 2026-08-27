import api from '@/lib/axios';

export const commentsService = {
  getAll: async (projectId: string) => {
    const { data } = await api.get(`/projects/${projectId}/comments`);
    return data;
  },
  create: async (projectId: string, content: string) => {
    const { data } = await api.post(`/projects/${projectId}/comments`, { content });
    return data;
  },
};
