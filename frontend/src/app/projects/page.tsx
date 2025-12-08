'use client';

import { useAuth } from '@/context/AuthContext';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import { Project, Role } from '@/types';
import ProjectCard from '@/components/ProjectCard';
import { useProjects } from '@/hooks/useProjects';

export default function ProjectsPage() {
  const { user } = useAuth();
  const { data: response, isLoading, page, setPage } = useProjects();
  const projects = response?.data || [];
  const meta = response?.meta;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-bold leading-tight text-foreground">Projects</h1>
            {user?.role === Role.ADMIN && (
              <Link
                href="/projects/new"
                className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
              >
                Create Project
              </Link>
            )}
          </div>

          {isLoading ? (
            <div className="text-center py-10">Loading...</div>
          ) : projects.length === 0 ? (
            <div className="text-center py-10 text-muted-foreground">No projects found.</div>
          ) : (
            <>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {projects.map((project: Project) => (
                  <ProjectCard key={project.id} project={project} currentUserRole={user?.role} />
                ))}
              </div>
              
              <div className="mt-8 flex justify-center gap-4 items-center">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="px-4 py-2 text-sm font-medium border rounded-md disabled:opacity-50 hover:bg-muted"
                >
                  Previous
                </button>
                <span className="text-sm">Page {page} of {meta?.last_page || 1}</span>
                <button
                  onClick={() => setPage((p) => p + 1)}
                  disabled={!meta || page >= meta.last_page}
                  className="px-4 py-2 text-sm font-medium border rounded-md disabled:opacity-50 hover:bg-muted"
                >
                  Next
                </button>
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  );
}
