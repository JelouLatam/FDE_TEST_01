'use client';

import Navbar from '@/components/Navbar';
import ProjectForm from '@/components/ProjectForm';
import { useAuth } from '@/context/AuthContext';
import { Role } from '@/types';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { projectsService } from '@/services/projects.service';

export default function NewProjectPage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && (!user || user.role !== Role.ADMIN)) {
      router.push('/projects');
    }
  }, [user, loading, router]);

  const handleCreate = async (data: any) => {
    await projectsService.create(data);
    router.push('/projects');
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="py-10">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold leading-tight text-foreground mb-8">Create New Project</h1>
          <ProjectForm onSubmit={handleCreate} />
        </div>
      </main>
    </div>
  );
}
