
import React from 'react'; 
import { Navigate, Outlet } from 'react-router-dom'; 
import { useAuth } from '../context/AuthContext'; 
import { type Role } from '../types/backend'; 

interface RoleBasedRouteProps{
    allowedRoles: Role[];
}

const RoleBaseRoute: React.FC<RoleBasedRouteProps> = ({allowedRoles}) => {
    const {role } = useAuth();
    const isAuthorized = role && allowedRoles.includes(role);
    if(isAuthorized){
        return <Outlet />
    }
    return <Navigate to="/unauthorized" replace/>

};
 export default RoleBaseRoute;  