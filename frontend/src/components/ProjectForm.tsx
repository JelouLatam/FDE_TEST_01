'use client';

import { useState } from 'react';
import { Project } from '@/types';
import Link from 'next/link';
import { useClients } from '@/hooks/useClients';

interface ProjectFormProps {
  initialData?: Partial<Project>;
  onSubmit: (data: any) => Promise<void>;
  isEdit?: boolean;
}

export default function ProjectForm({ initialData = {}, onSubmit, isEdit = false }: ProjectFormProps) {
  const [formData, setFormData] = useState({
    name: initialData.name || '',
    description: initialData.description || '',
    clientId: initialData.clientId || '',
    status: initialData.status || 'ACTIVE',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { data: clients = [], isLoading: isLoadingClients } = useClients();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await onSubmit(formData);
    } catch (err: any) {
        console.error("Form submission error", err);
        setError(err.response?.data?.message || 'Failed to save project');
    } finally {
        setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 bg-card p-6 shadow rounded-lg border border-border">
      {error && <div className="text-red-500 text-sm">{error}</div>}
      
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-foreground">
          Project Name
        </label>
        <div className="mt-1">
          <input
            type="text"
            id="name"
            required
            className="block w-full rounded-md border border-input bg-background px-3 py-2 shadow-sm focus:border-ring focus:outline-none focus:ring-ring sm:text-sm text-foreground"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
        </div>
      </div>

      <div>
        <label htmlFor="description" className="block text-sm font-medium text-foreground">
          Description
        </label>
        <div className="mt-1">
          <textarea
            id="description"
            rows={4}
            className="block w-full rounded-md border border-input bg-background px-3 py-2 shadow-sm focus:border-ring focus:outline-none focus:ring-ring sm:text-sm text-foreground"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          />
        </div>
      </div>

      <div>
        <label htmlFor="clientId" className="block text-sm font-medium text-foreground">
          Client
        </label>
        <div className="mt-1">
          {isLoadingClients ? (
             <div className="text-sm text-muted-foreground">Loading clients...</div>
          ) : (
            <select
                id="clientId"
                required
                className="form-select block w-full rounded-md border border-input bg-background py-2 px-3 shadow-sm focus:border-ring focus:outline-none focus:ring-ring sm:text-sm text-foreground"
                value={formData.clientId}
                onChange={(e) => setFormData({ ...formData, clientId: e.target.value })}
            >
                <option value="">Select a client</option>
                {clients.map((client: any) => (
                    <option key={client.id} value={client.id}>
                        {client.name} ({client.email})
                    </option>
                ))}
            </select>
          )}
        </div>
      </div>

      {isEdit && (
        <div>
            <label htmlFor="status" className="block text-sm font-medium text-foreground">Status</label>
            <select
                id="status"
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
                className="form-select mt-1 block w-full rounded-md border border-input bg-background py-2 px-3 shadow-sm focus:border-ring focus:outline-none focus:ring-ring sm:text-sm text-foreground"
            >
                <option value="ACTIVE">Active</option>
                <option value="COMPLETED">Completed</option>
                <option value="ON_HOLD">On Hold</option>
            </select>
        </div>
      )}

      <div className="flex justify-end gap-x-4">
        <Link href="/projects" className="rounded-md bg-background px-3 py-2 text-sm font-semibold text-foreground shadow-sm ring-1 ring-inset ring-input hover:bg-muted">
           Cancel
        </Link>
        <button
          type="submit"
          disabled={loading}
          className="rounded-md bg-primary px-3 py-2 text-sm font-semibold text-primary-foreground shadow-sm hover:bg-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:opacity-50"
        >
          {loading ? 'Saving...' : 'Save Project'}
        </button>
      </div>
    </form>
  );
}
