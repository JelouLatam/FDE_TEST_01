'use client';

import { useAuth } from '@/context/AuthContext';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import { Project, Role } from '@/types';
import ProjectCard from '@/components/ProjectCard';
import { useProjects } from '@/hooks/useProjects';

export default function ProjectsPage() {
  const { user } = useAuth();
  const { data: projects = [], isLoading } = useProjects();

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <main className="py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-bold leading-tight text-gray-900">Projects</h1>
            {user?.role === Role.ADMIN && (
              <Link
                href="/projects/new"
                className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
              >
                Create Project
              </Link>
            )}
          </div>

          {isLoading ? (
            <div className="text-center py-10">Loading...</div>
          ) : projects.length === 0 ? (
            <div className="text-center py-10 text-gray-500">No projects found.</div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {projects.map((project: Project) => (
                <ProjectCard key={project.id} project={project} currentUserRole={user?.role} />
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
