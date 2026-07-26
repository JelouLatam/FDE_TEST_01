import axios from 'axios';
import {type  AuthResponse, type User,type Role } from '../types/backend'; // Use the types we defined
const API_URL = import.meta.env.VITE_API_URL;
// Helper to get the correct base URL
const getBaseUrl = (apiUrl: string) => {
    // apiUrl is expected to be 'http://api:3000/api'
    return `${apiUrl}/auth`;
};

// Helper to set the Authorization header
const getConfig = (token: string) => ({
    headers: {
        Authorization: `Bearer ${token}`,
    },
});

export const login = async (email: string, password: string, apiUrl: string): Promise<AuthResponse> => {
    const url = `${getBaseUrl(apiUrl)}/login`;
    
    try {
        const response = await axios.post<AuthResponse>(url, {
            email,
            password,
        });

        // The backend returns a structured object { token, user }
        return response.data;
    } catch (error) {
        if (axios.isAxiosError(error) && error.response) {
            // Handle 401 Unauthorized or other backend errors
            throw new Error(error.response.data.message || 'Login failed.');
        }
        throw new Error('Could not connect to the authentication server.');
    }
};


export const register = async (email: string, password: string, name: string, role: Role): Promise<AuthResponse> => {
    const url = `${getBaseUrl(API_URL)}/register`;

    try {
        const response = await axios.post<AuthResponse>(url, {
            email,
            password,
            name,
            role,
        });

        return response.data;
    } catch (error) {
        if (axios.isAxiosError(error) && error.response) {
            throw new Error(error.response.data.message || 'Registration failed.');
        }
        throw new Error('Could not connect to the registration server.');
    }
};



// We only need the User object returned from the backend, not the whole AuthResponse
export const fetchCurrentUser = async (token: string, apiUrl: string): Promise<User> => {
    const url = `${getBaseUrl(apiUrl)}/me`;

    try {
        // Note: The /me endpoint returns { user: UserData }
        const response = await axios.get<{ user: User }>(url, getConfig(token));

        return response.data.user;
    } catch (error) {
        // Token is invalid, expired, or server error. The AuthContext should log out.
        throw new Error('Failed to fetch current user data.');
    }
};