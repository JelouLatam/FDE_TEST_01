import api from '@/lib/axios';

export const dashboardService = {
  getStats: async () => {
    const { data } = await api.get('/dashboard');
    return data;
  },
};
