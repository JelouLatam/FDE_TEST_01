import { useQuery } from '@tanstack/react-query';
import { dashboardService } from '@/services/dashboard.service';
import { useAuth } from '@/context/AuthContext';

export const useDashboard = () => {
  const { user } = useAuth();

  return useQuery({
    queryKey: ['dashboard'],
    queryFn: dashboardService.getStats,
    enabled: !!user,
  });
};
