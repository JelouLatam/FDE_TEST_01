import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const UnauthorizedPage: React.FC = () => {
    const { isAuthenticated, user } = useAuth();
   
    // Determine the safe link based on authentication status
    let primaryLink = '/login';
    let linkText = 'Go to Login Page';
    let message = "You do not have permission to view this page. ";

    if (isAuthenticated && user) {
        // If logged in, send them back to their own dashboard
        primaryLink = user.role === 'Admin' ? '/dashboard' : '/projects';
        linkText = `Go to Your ${user.role} Dashboard`;
        message += "Your current role does not allow access to this resource.";
    } else {
        message += "Please log in with an authorized account.";
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
            <div className="w-full max-w-lg bg-white p-8 border border-red-200 rounded-lg shadow-xl text-center">
               
                <h2 className="text-4xl font-extrabold text-red-700 mb-4">
                    403 - Access Denied
                </h2>
               
                <p className="text-lg text-gray-700 mb-6">
                    {message}
                </p>

                <div className="flex justify-center space-x-4">
                    <Link
                        to={primaryLink}
                        className="px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                    >
                        {linkText}
                    </Link>

                    {/* Optional secondary link back home if authenticated */}
                    {isAuthenticated && (
                        <Link
                            to="/"
                            className="px-6 py-3 text-base font-medium rounded-md text-gray-700 bg-gray-100 hover:bg-gray-200"
                        >
                            Go Home
                        </Link>
                    )}
                </div>
            </div>
        </div>
    );
};

export default UnauthorizedPage;
