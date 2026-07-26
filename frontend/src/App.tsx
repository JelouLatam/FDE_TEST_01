import './App.css'
import { Routes, Route } from 'react-router-dom';

// Components (Need to be created)
import LoginPage from './pages/LoginPage';
//import RegisterPage from './pages/RegisterPage';
import AdminDashboardPage from './pages/Admin/AdminDashboardPage';
import ClientDashboardPage from './pages/Client/ClientDashboardPage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import ProjectFormPage from './pages/Admin/ProjectFormPage';
import UnauthorizedPage from './pages/UnauthorizedPage';
import RegisterPage from './pages/Auth/RegisterPage';
import Layout from './components/Layout'; // Shared navigation and structure

// Custom Route Components
import PrivateRoute from './routes/PrivateRoute';
import RoleBasedRoute from './routes/RoleBaseRoute';

function App() {
    return (
        <Routes>
            {/* Public Routes */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/unauthorized" element={<UnauthorizedPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route element={<PrivateRoute />}>
                <Route path="/" element={<Layout />}>
                    {/* Role-Based Routes (Access based on specific role) */}
                    
                    {/* 1. ADMIN ONLY */}
                    <Route element={<RoleBasedRoute allowedRoles={['Admin']} />}>
                        {/* Admin Dashboard (Overview of all projects) */}
                        <Route path="/dashboard" element={<AdminDashboardPage />} />
                        {/* Admin Project Management (CRUD) */}
                        <Route path="/projects/manage"  element={<ProjectFormPage />} />
                         {/* Admin Project Management (CRUD) */}
                        <Route path="/projects/manage/:id"  element={<ProjectFormPage />} />
                        
                    </Route>
                    

                    {/* 2. CLIENT ONLY */}
                    <Route element={<RoleBasedRoute allowedRoles={['Client']} />}>
                        {/* Client Dashboard (List of their projects) */}
                        <Route path="/dashboard-client" element={<ClientDashboardPage />} />
                    </Route>

                    {/* 3. SHARED ROUTES (Admins and Clients) */}
                    {/* Note: The ProjectDetailPage must fetch data based on the user's role to see comments, etc. */}
                    <Route path="/projects/details/:id" element={<ProjectDetailPage />} />
                    
                    {/* Default Route after login: Redirects based on role */}
                    <Route path="/" element={<div>Role Redirect Page</div>} /> 
                </Route>
            </Route>
            
            {/* Catch-all for 404s */}
            <Route path="*" element={<div>404 Not Found</div>} />
        </Routes>
    );
}

export default App;