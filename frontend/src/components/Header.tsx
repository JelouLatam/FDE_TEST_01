import React from 'react';
import { useAuth } from '../context/AuthContext';

const Header: React.FC = () => {
    const { user, logout } = useAuth();

    return (
        <header className="flex items-center justify-between h-16 bg-white shadow-md px-6">
            {/* Left side (Future search bar or page title) */}
            <div className="text-xl font-semibold text-gray-800">
                {/* Dynamically show a simple greeting */}
                Welcome, {user?.name.split(' ')[0] || 'User'}
            </div>

            {/* Right side (User/Logout) */}
            <div className="flex items-center space-x-4">
               
                {/* User Role Badge */}
                <span className={`px-3 py-1 text-sm font-semibold rounded-full capitalize
                    ${user?.role === 'Admin' ? 'bg-indigo-100 text-indigo-700' : 'bg-green-100 text-green-700'}
                `}>
                    {user?.role}
                </span>

                {/* Logout Button */}
                <button
                    onClick={logout}
                    className="flex items-center px-4 py-2 border border-transparent rounded-md text-sm font-medium text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                >
                    Logout
                </button>
            </div>
        </header>
    );
};

export default Header;