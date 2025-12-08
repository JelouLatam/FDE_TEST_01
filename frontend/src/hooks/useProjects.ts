import { useQuery } from '@tanstack/react-query';
import { projectsService } from '@/services/projects.service';

export const useProjects = () => {
  return useQuery({
    queryKey: ['projects'],
    queryFn: projectsService.getAll,
  });
};

export const useProject = (id: string) => {
  return useQuery({
    queryKey: ['project', id],
    queryFn: () => projectsService.getOne(id),
    enabled: !!id,
    retry: false,
  });
};
