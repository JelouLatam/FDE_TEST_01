import React, { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { fetchDashboardData } from '../../api/dashboard';
import { type AdminDashboardData,type  DashboardResponse,type Project } from '../../types/backend';
import DashboardCard from '../../components/DashboardCard';
import { Link } from 'react-router-dom';

const AdminDashboardPage: React.FC = () => {
    const { token } = useAuth();
    const [data, setData] = useState<AdminDashboardData | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const loadData = async () => {
            if (!token) return;

            try {
                const response: DashboardResponse = await fetchDashboardData(token);
               
                if (response.role === 'Admin') {
                    setData(response.data as AdminDashboardData);
                } else {
                    setError("Unauthorized role access detected.");
                }
            } catch (err: any) {
                setError(err.message || "Could not load dashboard data.");
            } finally {
                setLoading(false);
            }
        };

        loadData();
    }, [token]);

    if (loading) return <div className="p-8 text-center">Loading Dashboard...</div>;
    if (error) return <div className="p-8 text-red-600 text-center">Error: {error}</div>;
    if (!data) return <div className="p-8 text-center">No data available.</div>;

    return (
        <div className="p-4 sm:p-6 lg:p-8">
           
            <div className="flex justify-between items-center mb-6">
                 <h1 className="text-3xl font-extrabold text-gray-900">Admin Overview</h1>
                  <Link  to="/projects/manage" 
                  className="flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500" >
                     <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor"> 
                     <path fillRule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" 
                     clipRule="evenodd" /> </svg> Create New Project 
                     </Link> 
                     </div>  
           

            {/* 1. Metrics Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                <DashboardCard title="Total Projects" value={data.totalProjects} color="indigo" />
                <DashboardCard title="Active Projects" value={data.activeProjects} color="blue" />
                <DashboardCard title="Total Clients" value={data.totalClients} color="green" />
            </div>

            {/* 2. Recent Projects Table */}
            <div className="bg-white shadow-lg rounded-lg overflow-hidden">
                <div className="px-6 py-4 border-b">
                    <h2 className="text-xl font-semibold text-gray-800">Recent Activity</h2>
                </div>
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Project Name</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Client</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Created</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {data.recentProjects.map((project: Project) => (
                                <tr key={project.id}>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-indigo-600 hover:text-indigo-900">
                                         <Link  to={`/projects/manage/${project.id}`}> {project.name} 
                                        </Link> 
                                        
                                    </td>
                                    {/* Safely access client name */}
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                        {project.client?.name || 'N/A'}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                                            project.status === 'active' ? 'bg-blue-100 text-blue-800' :
                                            project.status === 'completed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                                        }`}>
                                            {project.status.toUpperCase()}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                       
                                        {((project.createdAt=== undefined) ? new Date() : new Date(project.createdAt)).toLocaleDateString()}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                {data.recentProjects.length === 0 && (
                    <p className="p-6 text-center text-gray-500">No recent projects to display.</p>
                )}
            </div>
        </div>
    );
};

export default AdminDashboardPage;