import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '@/lib/axios';

export const useComments = (projectId: string) => {
  return useQuery({
    queryKey: ['comments', projectId],
    queryFn: async () => {
      const { data } = await api.get(`/projects/${projectId}/comments`);
      return data;
    },
    enabled: !!projectId,
  });
};

export const useCreateComment = (projectId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (content: string) => {
      await api.post(`/projects/${projectId}/comments`, { content });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['comments', projectId] });
    },
  });
};
