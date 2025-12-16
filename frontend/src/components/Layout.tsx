import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';

const Layout: React.FC = () => {
    return (
        
        <div className="flex h-screen bg-gray-100">
           
            {/* 1. Sidebar */}
            <Sidebar />
           
            <div className="flex flex-col flex-1 overflow-hidden">
               
                {/* 2. Header */}
                <Header />
               
                {/* 3. Main Content Area */}
                <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100">
                    <div className="container mx-auto px-6 py-8">
                        {/* The Outlet renders the current child route component (e.g., Dashboard, ProjectDetailPage) */}
                        <Outlet />
                    </div>
                </main>
            </div>
        </div>
    );
};

export default Layout;