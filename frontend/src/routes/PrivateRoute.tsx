
import React from 'react'; 
import { Navigate, Outlet } from 'react-router-dom'; 
import { useAuth } from '../context/AuthContext'; 
/** * Ensures the user is authenticated before accessing the route. */ 
const PrivateRoute: React.FC = () => { const { isAuthenticated } = useAuth();
 // If authenticated, render the children (Outlet), otherwise redirect to login 
 return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
 };
 export default PrivateRoute;  