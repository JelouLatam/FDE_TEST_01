import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { projectsService } from '@/services/projects.service';

export const useProjects = () => {
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);

  const query = useQuery({
    queryKey: ['projects', page, limit],
    queryFn: () => projectsService.getAll(page, limit),
  });

  return { ...query, page, setPage, limit, setLimit };
};

export const useProject = (id: string) => {
  return useQuery({
    queryKey: ['project', id],
    queryFn: () => projectsService.getOne(id),
    enabled: !!id,
    retry: false,
  });
};
