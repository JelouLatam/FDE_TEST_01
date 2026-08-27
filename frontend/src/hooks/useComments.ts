import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { commentsService } from '@/services/comments.service';

export const useComments = (projectId: string) => {
  return useQuery({
    queryKey: ['comments', projectId],
    queryFn: () => commentsService.getAll(projectId),
    enabled: !!projectId,
  });
};

export const useCreateComment = (projectId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (content: string) => commentsService.create(projectId, content),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['comments', projectId] });
    },
  });
};
