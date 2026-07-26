import React, { createContext, useContext, useState, useEffect } from 'react';
import { login as apiLogin, register as apiRegister, fetchCurrentUser } from '../api/auth'; 
import { type Project,type Role, type User } from '../types/backend'; 



export interface AuthUser extends User { }

interface AuthContextType {
    user: AuthUser | null;
    token: string | null;
    isAuthenticated: boolean;
    role: Role | null;
    login: (email: string, password: string) => Promise<void>;
    register: (email: string, password: string, name: string, role: Role) => Promise<void>;
    logout: () => void;
    // We can also expose dashboard data here for quick access
    dashboardData: Project[] | null;
}

// Initial state for the context
const AuthContext = createContext<AuthContextType | undefined>(undefined);

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<AuthUser | null>(null);
    const [token, setToken] = useState<string | null>(localStorage.getItem('jwtToken'));
    const [dashboardData, setDashboardData] = useState<Project[] | null>(null);
    const isAuthenticated = !!user && !!token;
    const role = user?.role || null;

    // --- JWT and User Sync ---
    useEffect(() => {
        if (token) {
            localStorage.setItem('jwtToken', token);
            // Function to fetch user data if only a token is present (e.g., on page refresh)
            syncUser(token);
        } else {
            localStorage.removeItem('jwtToken');
            setUser(null);
        }
    }, [token]);

    const syncUser = async (current_token: string) => {
        try {
            // Call the GET /api/auth/me endpoint
            const userData = await fetchCurrentUser(current_token, API_URL);
           
            setUser({
                id: userData.id,
                email: userData.email,
                name: userData.name,
                role: userData.role as Role,
                clientId: userData.clientId,
            });
        } catch (error) {
            console.error("Token invalid or expired, logging out:", error);
            logout(); // Force logout if token is invalid
        }
    };

    // --- Authentication Functions ---
    const login = async (email: string, password: string) => {
        const { user: userData, token: jwtToken } = await apiLogin(email, password, API_URL);
        setToken(jwtToken);
        // User state will be updated by the useEffect call after setToken
        setUser({
            id: userData.id,
            email: userData.email,
            name: userData.name,
            role: userData.role as Role,
            clientId: userData.clientId,
        });
    };

    const register = async (email: string, password: string, name: string, userRole: Role) => {
        const { user: userData, token: jwtToken } = await apiRegister(email, password, name, userRole, API_URL);
        setToken(jwtToken);
        setUser({
            id: userData.id,
            email: userData.email,
            name: userData.name,
            role: userRole,
            clientId: userData.clientId,
        });
    };

    const logout = () => {
        setToken(null);
        setUser(null);
        setDashboardData(null);
        // localStorage.removeItem('jwtToken') handled by useEffect
    };

    // --- Context Value ---
    const contextValue: AuthContextType = {
        user,
        token,
        isAuthenticated,
        role,
        login,
        register,
        logout,
        dashboardData: dashboardData,
    };

    return (
        <AuthContext.Provider value={contextValue}>
            {children}
        </AuthContext.Provider>
    );
};

// Hook for easy context consumption
export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};