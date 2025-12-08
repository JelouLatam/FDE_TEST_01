import { useQuery } from '@tanstack/react-query';
import { authService } from '@/services/auth.service';

export const useClients = () => {
  return useQuery({
    queryKey: ['clients'],
    queryFn: authService.getClients,
  });
};
