'use client';

import Navbar from '@/components/Navbar';
import ProjectForm from '@/components/ProjectForm';
import { useAuth } from '@/context/AuthContext';
import { Project, Role } from '@/types';
import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { projectsService } from '@/services/projects.service';

export default function EditProjectPage() {
  const { id } = useParams();
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && (!user || user.role !== Role.ADMIN)) {
        router.push('/projects');
        return;
    }

    const fetchProject = async () => {
      try {
        const data = await projectsService.getOne(id as string);
        setProject(data);
      } catch (error) {
        console.error('Failed to fetch project', error);
      } finally {
        setLoading(false);
      }
    };

    if (id && user?.role === Role.ADMIN) fetchProject();
  }, [id, user, authLoading, router]);

  const handleUpdate = async (data: any) => {
    await projectsService.update(id as string, data);
    router.push(`/projects/${id}`);
  };

  if (authLoading || loading) return <div>Loading...</div>;
  if (!project) return <div>Project not found</div>;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="py-10">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold leading-tight text-foreground mb-8">Edit Project</h1>
          <ProjectForm initialData={project} onSubmit={handleUpdate} isEdit />
        </div>
      </main>
    </div>
  );
}
