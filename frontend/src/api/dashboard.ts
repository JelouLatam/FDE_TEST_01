import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL;

const getConfig = (token: string) => ({
    headers: { Authorization: `Bearer ${token}` },
});

// A generic function to fetch dashboard data, structured by role in the backend
export const fetchDashboardData = async (token: string) => {
    const url = `${API_URL}/dashboard`;

    try {
        // The response body includes { role: 'Admin', data: AdminDashboardData }
        const response = await axios.get<{ role: 'Admin' | 'Client', data: any }>(url, getConfig(token));

        return response.data;
    } catch (error) {
        if (axios.isAxiosError(error) && error.response && error.response.status === 401) {
             throw new Error("Session expired or unauthorized access.");
        }
        throw new Error('Failed to fetch dashboard metrics.');
    }
};