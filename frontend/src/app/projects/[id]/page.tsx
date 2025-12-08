'use client';

import { useEffect, useState } from 'react';
import Navbar from '@/components/Navbar';
import { projectsService } from '@/services/projects.service';
import { Role } from '@/types';
import { useAuth } from '@/context/AuthContext';
import CommentList from '@/components/CommentList';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';

import { useProject } from '@/hooks/useProjects';

export default function ProjectDetailPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const router = useRouter();

  const { data: project, isLoading, error } = useProject(id as string);

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this project?')) return;
    try {
      await projectsService.delete(id as string);
      router.push('/projects');
    } catch (error) {
      console.error('Failed to delete project', error);
      alert('Failed to delete project');
    }
  };

  if (isLoading) return <div>Loading...</div>;
  if (error || !project) return <div>Project not found</div>;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="py-10">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
           <div className="mb-4">
            <Link href="/projects" className="text-primary hover:text-primary/80">
              &larr; Back to Projects
            </Link>
          </div>

          <div className="overflow-hidden rounded-lg bg-card shadow border border-border">
            <div className="px-4 py-5 sm:p-6">
              <div className="md:flex md:items-center md:justify-between">
                <div className="min-w-0 flex-1">
                  <h2 className="text-2xl font-bold leading-7 text-foreground sm:truncate sm:text-3xl sm:tracking-tight">
                    {project.name}
                  </h2>
                </div>
                <div className="mt-4 flex md:ml-4 md:mt-0">
                  {user?.role === Role.ADMIN && (
                    <>
                      <Link
                        href={`/projects/${id}/edit`}
                        className="inline-flex items-center rounded-md bg-background px-3 py-2 text-sm font-semibold text-foreground shadow-sm ring-1 ring-inset ring-input hover:bg-muted"
                      >
                        Edit
                      </Link>
                      <button
                        type="button"
                        onClick={handleDelete}
                        className="ml-3 inline-flex items-center rounded-md bg-red-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-red-500"
                      >
                        Delete
                      </button>
                    </>
                  )}
                </div>
              </div>
              
              <div className="mt-4">
                 <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                    project.status === 'ACTIVE' ? 'bg-green-100 text-green-800' :
                    project.status === 'COMPLETED' ? 'bg-blue-100 text-blue-800' :
                    'bg-yellow-100 text-yellow-800'
                  }`}>
                  {project.status}
                </span>
                <p className="mt-4 text-muted-foreground">{project.description}</p>
              </div>
            </div>
          </div>
          
          <CommentList projectId={project.id} />
        </div>
      </main>
    </div>
  );
}
