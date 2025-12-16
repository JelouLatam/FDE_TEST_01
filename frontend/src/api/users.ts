import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL;

// Type definition for the data returned by the backend
export interface ClientUser {
    id: number;
    name: string;
    email: string;
}

const getConfig = (token: string) => ({
    headers: { Authorization: `Bearer ${token}` },
});

export const fetchClientUsers = async (token: string): Promise<ClientUser[]> => {
    const url = `${API_URL}/users/clients`;

    try {
        const response = await axios.get<ClientUser[]>(url, getConfig(token));
        return response.data;
    } catch (error) {
        if (axios.isAxiosError(error) && error.response) {
             throw new Error(error.response.data.message || "Failed to fetch client list.");
        }
        throw new Error('Could not connect to the server to fetch users.');
    }
};
