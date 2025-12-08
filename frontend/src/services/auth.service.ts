import api from '@/lib/axios';

export const authService = {
  me: async () => {
    const { data } = await api.get('/auth/me');
    return data;
  },
  login: async (credentials: any) => {
    const { data } = await api.post('/auth/login', credentials);
    return data;
  },
  register: async (registerData: any) => {
    const { data } = await api.post('/auth/register', registerData);
    return data;
  },
  logout: async () => {
    const { data } = await api.post('/auth/logout');
    return data;
  },
  getClients: async () => {
    const { data } = await api.get('/auth/clients');
    return data;
  },
};
