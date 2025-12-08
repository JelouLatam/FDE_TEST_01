import { Project, Role } from '@/types';
import Link from 'next/link';

interface ProjectCardProps {
  project: Project & {
    client?: { name: string };
    createdBy?: { name: string };
  };
  currentUserRole?: Role;
}

export default function ProjectCard({ project, currentUserRole }: ProjectCardProps) {
  const statusColors = {
    ACTIVE: 'bg-green-100 text-green-800',
    COMPLETED: 'bg-blue-100 text-blue-800',
    ON_HOLD: 'bg-yellow-100 text-yellow-800',
  };

  return (
    <div className="overflow-hidden rounded-lg bg-white shadow hover:shadow-md transition-shadow duration-200">
      <div className="p-6">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-medium leading-6 text-gray-900">
            <Link href={`/projects/${project.id}`} className="hover:underline">
              {project.name}
            </Link>
          </h3>
          <span
            className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
              statusColors[project.status] || 'bg-gray-100 text-gray-800'
            }`}
          >
            {project.status}
          </span>
        </div>
        <p className="mt-2 text-sm text-gray-500 line-clamp-2">{project.description}</p>
        <div className="mt-4 text-xs text-gray-500">
          <p>Client: {project.client?.name || 'N/A'}</p>
          <p>Created: {new Date(project.createdAt).toLocaleDateString()}</p>
        </div>
      </div>
      <div className="bg-gray-50 px-6 py-3">
        <Link
          href={`/projects/${project.id}`}
          className="text-sm font-medium text-indigo-600 hover:text-indigo-500"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}
