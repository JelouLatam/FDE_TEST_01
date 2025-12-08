'use client';

import { useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import Navbar from '@/components/Navbar';
import { useRouter } from 'next/navigation';
import { useDashboard } from '@/hooks/useDashboard';

export default function Dashboard() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login');
    }
  }, [user, authLoading, router]);

  const { data: stats, isLoading } = useDashboard();

  if (authLoading || (isLoading && user)) {
    return <div>Loading...</div>;
  }

  if (!user) return null;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold leading-tight text-foreground">Dashboard</h1>
          
          <div className="mt-8">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">

              <div className="overflow-hidden rounded-lg bg-card shadow border border-border">
                <div className="px-4 py-5 sm:p-6">
                  <dt className="truncate text-sm font-medium text-muted-foreground">Total Projects</dt>
                  <dd className="mt-1 text-3xl font-semibold text-foreground">{stats?.totalProjects || 0}</dd>
                </div>
              </div>


              {stats?.projectsByStatus?.map((statusGroup: any) => (
                 <div key={statusGroup.status} className="overflow-hidden rounded-lg bg-card shadow border border-border">
                 <div className="px-4 py-5 sm:p-6">
                   <dt className="truncate text-sm font-medium text-muted-foreground">Status: {statusGroup.status}</dt>
                   <dd className="mt-1 text-3xl font-semibold text-foreground">{statusGroup._count.status}</dd>
                 </div>
               </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
