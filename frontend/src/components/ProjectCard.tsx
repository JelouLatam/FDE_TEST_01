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
    <div className="overflow-hidden rounded-lg bg-card shadow hover:shadow-md transition-shadow duration-200 border border-border">
      <div className="p-6">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-medium leading-6 text-foreground">
            <Link href={`/projects/${project.id}`} className="hover:underline">
              {project.name}
            </Link>
          </h3>
          <span
            className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
              statusColors[project.status] || 'bg-muted text-muted-foreground'
            }`}
          >
            {project.status}
          </span>
        </div>
        <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{project.description}</p>
        <div className="mt-4 text-xs text-muted-foreground">
          <p>Client: {project.client?.name || 'N/A'}</p>
          <p>Created: {new Date(project.createdAt).toLocaleDateString()}</p>
        </div>
      </div>
      <div className="bg-muted px-6 py-3">
        <Link
          href={`/projects/${project.id}`}
          className="text-sm font-medium text-primary hover:text-primary/80"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}
