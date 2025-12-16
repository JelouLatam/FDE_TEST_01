import React, { useState, useEffect, type FormEvent } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
    createProject,
    updateProject, // Needs to be imported from projects.ts
    fetchProjectDetails, // Used to load existing data for editing
} from '../../api/projects';
import { fetchClientUsers, type ClientUser } from '../../api/users'
import { type Project, type ProjectStatus } from '../../types/backend';

interface FormData {
    name: string;
    description: string;
    status: ProjectStatus;
    clientId: number | string; // Use string for form input, convert to number on submit
}

const ProjectFormPage: React.FC = () => {
    const navigate = useNavigate();
    const { token } = useAuth();
    const { id } = useParams<{ id: string }>(); // Check for project ID in URL
    const projectId = id ? parseInt(id) : null;
   
    // State for form data
    const [formData, setFormData] = useState<FormData>({
        name: '',
        description: '',
        status: 'active',
        clientId: '',
    });
   
    // State for UI elements
    const [clients, setClients] = useState<ClientUser[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [submitting, setSubmitting] = useState(false);
   
    const isEditMode = !!projectId;

    // --- 1. Data Fetching for Clients and Edit Mode ---
    useEffect(() => {
        const loadFormData = async () => {
            if (!token) {
                setError("Authentication token required.");
                setLoading(false);
                return;
            }

            try {
                // Fetch all clients for the dropdown
                const usersResponse = await fetchClientUsers(token);
                setClients(usersResponse);

                // If in Edit Mode, fetch existing project data
                if (isEditMode && projectId) {
                    const projectData: Project = await fetchProjectDetails(projectId, token);
                   
                    setFormData({
                        name: projectData.name,
                        description: projectData.description,
                        status: projectData.status,
                        clientId: String(projectData.clientId),
                    });
                }
            } catch (err: any) {
                setError(err.message || "Failed to load project or client data.");
            } finally {
                setLoading(false);
            }
        };

        loadFormData();
    }, [token, projectId, isEditMode]);

    // --- 2. Form Handlers ---

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setError(null);
        setSubmitting(true);
       
        if (!token) {
            setSubmitting(false);
            return setError("Authentication token is missing.");
        }

        const dataToSend = {
            ...formData,
            clientId: parseInt(formData.clientId as string), // Ensure Client ID is a number
        };
       
        try {
            if (isEditMode && projectId) {
                // UPDATE Logic
                await updateProject(projectId, dataToSend, token);
                alert('Project updated successfully!');
            } else {
                // CREATE Logic
                await createProject(dataToSend, token);
                alert('Project created successfully!');
                
            }
           
          navigate('/dashboard'); // Redirect to dashboard after success

        } catch (err: any) {
            setError(err.message || `Failed to ${isEditMode ? 'update' : 'create'} project.`);
        } finally {
            setSubmitting(false);
        }
    };
   
    // --- 3. UI Rendering ---

    if (loading) return <div className="p-8 text-center">Loading form data...</div>;
    if (error && !submitting) return <div className="p-8 text-red-600 text-center">Error: {error}</div>;

    const pageTitle = isEditMode ? `Edit Project: ${formData.name || 'Loading...'}` : 'Create New Project';

    return (
        <div className="max-w-3xl mx-auto py-8">
            <h1 className="text-3xl font-extrabold text-gray-900 mb-6">{pageTitle}</h1>

            <form onSubmit={handleSubmit} className="bg-white p-8 rounded-xl shadow-2xl space-y-6">
               
                {submitting && <div className="p-3 text-center bg-yellow-100 text-yellow-700 rounded">Submitting... Please wait.</div>}
               
                {/* 1. Project Name */}
                <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700">Project Name</label>
                    <input
                        type="text"
                        name="name"
                        id="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-3"
                    />
                </div>

                {/* 2. Description */}
                <div>
                    <label htmlFor="description" className="block text-sm font-medium text-gray-700">Description</label>
                    <textarea
                        name="description"
                        id="description"
                        rows={5}
                        required
                        value={formData.description}
                        onChange={handleChange}
                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-3 resize-none"
                    />
                </div>
               
                {/* 3. Client Assignment (Dropdown) */}
                <div>
                    <label htmlFor="clientId" className="block text-sm font-medium text-gray-700">Assign Client</label>
                    <select
                        name="clientId"
                        id="clientId"
                        required
                        value={formData.clientId}
                        onChange={handleChange}
                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-3 bg-white"
                    >
                        <option value="">-- Select a Client --</option>
                        {clients.map(client => (
                            <option key={client.id} value={client.id}>
                                {client.name} ({client.email})
                            </option>
                        ))}
                    </select>
                </div>
               
                {/* 4. Status (Only visible/editable in Edit Mode) */}
                {isEditMode && (
                    <div>
                        <label htmlFor="status" className="block text-sm font-medium text-gray-700">Project Status</label>
                        <select
                            name="status"
                            id="status"
                            required
                            value={formData.status}
                            onChange={handleChange}
                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-3 bg-white"
                        >
                            <option value="active">Active</option>
                            <option value="on-hold">On Hold</option>
                            <option value="completed">Completed</option>
                        </select>
                    </div>
                )}


                {/* Submission Button */}
                <div>
                    <button
                        type="submit"
                        disabled={submitting}
                        className="w-full py-3 px-4 border border-transparent rounded-md shadow-lg text-lg font-medium text-white bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50"
                    >
                        {submitting ? 'Saving...' : (isEditMode ? 'Update Project' : 'Create Project')}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default ProjectFormPage;