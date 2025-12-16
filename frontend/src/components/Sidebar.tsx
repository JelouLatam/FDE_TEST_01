import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { type Role } from '../types/backend';

// Define navigation links for each role
const NAV_LINKS: Record<Role, { name: string; path: string }[]> = {
    Admin: [
        { name: 'Dashboard', path: '/dashboard' },
        { name: 'Create Project', path: '/projects/manage' },
        // Could add a link to an Admin-only User Management page here
    ],
    Client: [
        { name: 'My Projects', path: '/dashboard' }, // Client dashboard shows their projects
    ],
};

const Sidebar: React.FC = () => {
    const { user } = useAuth();
    const location = useLocation();

    if (!user) return null; // Should not happen in protected route, but safety first

    const links = NAV_LINKS[user.role as Role] || [];
   
    // Determine the base path for active highlighting (e.g., /projects/1 should highlight /dashboard)
    const getIsActive = (path: string) => {
        return location.pathname === path || (path === '/dashboard' && location.pathname.startsWith('/projects'));
    };

    return (
        <div className="flex flex-col w-64 bg-gray-800 text-white shadow-xl">
            {/* Logo/App Title */}
            <div className="flex items-center justify-center h-20 shadow-md">
                <Link to="/dashboard" className="text-2xl font-extrabold text-indigo-400">
                    ProjectFlow
                </Link>
            </div>

            {/* Navigation Links */}
            <nav className="flex-1 p-4 space-y-2">
                {links.map((link) => (
                    <Link
                        key={link.name}
                        to={link.path}
                        className={`
                            flex items-center px-4 py-2 rounded-lg transition duration-200
                            ${getIsActive(link.path)
                                ? 'bg-indigo-600 text-white shadow-md'
                                : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                            }
                        `}
                    >
                        {/* Placeholder for Icon (using a simple circle) */}
                        <span className="w-2 h-2 mr-3 rounded-full bg-current"></span>
                        {link.name}
                    </Link>
                ))}
            </nav>
           
            {/* User Footer (Optional: Version, etc.) */}
            <div className="p-4 border-t border-gray-700 text-sm text-gray-500">
                <p>Role: {user.role}</p>
            </div>
        </div>
    );
};

export default Sidebar;