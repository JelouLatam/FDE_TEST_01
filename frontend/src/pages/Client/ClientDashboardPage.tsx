import React, { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { fetchDashboardData } from '../../api/dashboard';
import { type ClientDashboardData,type DashboardResponse, type Project } from '../../types/backend';
import DashboardCard from '../../components/DashboardCard';
import { Link } from 'react-router-dom';

const ClientDashboardPage: React.FC = () => {
    const { token, user } = useAuth();
    const [data, setData] = useState<ClientDashboardData | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const loadData = async () => {
            if (!token) return; // Wait for token to be available

            try {
                // Fetch data, the backend filters by the authenticated user's ID
                const response: DashboardResponse = await fetchDashboardData(token);
               console.log('debgu');
                console.log(response);
                if (response.role === 'Client') {
                    setData(response.data as ClientDashboardData);
                } else {
                    // Safety check if an admin accidentally lands here
                    setError("Unauthorized role access detected.");
                }
            } catch (err: any) {
                setError(err.message || "Could not load client dashboard data.");
            } finally {
                setLoading(false);
            }
        };

        loadData();
    }, [token]);

    if (loading) return <div className="p-8 text-center">Loading Your Projects...</div>;
    if (error) return <div className="p-8 text-red-600 text-center">Error: {error}</div>;
    if (!data) return <div className="p-8 text-center">No project data available.</div>;

    // Filter projects client-side for displaying metrics and lists
    const activeProjects = data.activeProjects.filter(p => p.status === 'active');
    const completedProjects = data.activeProjects.filter(p => p.status === 'completed');

    return (
        <div className="p-4 sm:p-6 lg:p-8">
            <h1 className="text-3xl font-extrabold text-gray-900 mb-2">Welcome, {user?.name}!</h1>
            <p className="text-gray-500 mb-6">Overview of your assigned projects.</p>

            {/* 1. Metrics Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                <DashboardCard title="Total Assigned" value={data.totalAssignedProjects} color="blue" />
                <DashboardCard title="Active Projects" value={activeProjects.length} color="indigo" />
                <DashboardCard title="Completed Projects" value={completedProjects.length} color="green" />
            </div>

            {/* 2. Active Projects List */}
            <ProjectList
                title="Your Active Projects"
                projects={activeProjects}
                emptyMessage="You currently have no active projects."
            />
        </div>
    );
};

export default ClientDashboardPage;


// --- Helper Component for Project Listing (Reused from Admin Dashboard) ---

interface ProjectListProps {
    title: string;
    projects: Project[];
    emptyMessage: string;
}

const ProjectList: React.FC<ProjectListProps> = ({ title, projects, emptyMessage }) => (
    <div className="bg-white shadow-lg rounded-lg p-6 mb-8">
        <h2 className="text-xl font-semibold text-gray-800 mb-4 border-b pb-2">{title}</h2>
       
        {projects.length === 0 ? (
            <p className="text-gray-500 italic">{emptyMessage}</p>
        ) : (
            <ul className="divide-y divide-gray-100">
                {projects.map(project => (
                    <li key={project.id} className="py-3 flex justify-between items-center hover:bg-gray-50 transition duration-150">
                        <div>
                            {/* Link to Project Detail Page */}
                            <Link to={`/projects/details/${project.id}`} className="text-lg font-medium text-indigo-600 hover:text-indigo-800">
                                {project.name}
                            </Link>
                            <p className="text-sm text-gray-500">{project.description.substring(0, 100)}...</p>
                        </div>
                        <span className={`px-3 py-1 text-xs font-semibold rounded-full ${
                            project.status === 'active' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'
                        }`}>
                            {project.status.toUpperCase()}
                        </span>
                    </li>
                ))}
            </ul>
        )}
    </div>
);
