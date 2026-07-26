import prisma from '../config/prisma';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { User, Role } from '@prisma/client';

const JWT_SECRET = process.env.JWT_SECRET as string;


interface AuthPayload {
    id: number;
    role: Role;
    clientId?: number;
}

// Helper function to generate the JWT
const generateToken = (payload: AuthPayload): string => {
    return jwt.sign(payload, JWT_SECRET, { expiresIn: '1d' });
};

// --- Registration Logic ---
export const registerUser = async (email: string, password: string, name: string, role: Role) => {
    // 1. Check if user already exists
    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
        throw new Error('User already exists.');
    }
    const salt = await bcrypt.genSalt();
    // 2. Hash Password
    const passwordHash = await bcrypt.hash(password, salt);

    // 3. Handle Client ID (CRITICAL: All 'Client' users need a clientId)
    let user;
    let clientId: number | undefined = undefined;

    // For this simplified model, we assume the clientId is generated upon registration.
    // In a real app, a Client entity would be created first, and its ID used here.
    // Since our schema links ClientId directly on User, we will simulate a unique ID generation
    // for demonstration, or rely on the User ID being the Client ID for simplicity.
    // Let's use the created User ID as the Client ID for simplicity.
   
    // Create the User (and implicitly the Client ID for 'Client' roles will be its own ID later)
    user = await prisma.user.create({
        data: {
            email,
            passwordHash,
            name,
            role,
        }
    });

    // If the role is 'Client', update the user to set their own ID as their clientId
    if (role === Role.Client) {
        user = await prisma.user.update({
            where: { id: user.id },
            data: { clientId: user.id } // Linking self-ID as the client ID for access checks
        });
        clientId = user.id;
    }
   
    // 4. Generate Token
    const payload: AuthPayload = { id: user.id, role: user.role, clientId: user.clientId || undefined };
    const token = generateToken(payload);

    return { user, token };
};

// --- Login Logic ---
export const loginUser = async (email: string, password: string) => {
    // 1. Find the user
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
        throw new Error('Invalid credentials.');
    }

    // 2. Compare passwords
    const isPasswordValid = await bcrypt.compare(password, user.passwordHash);
    if (!isPasswordValid) {
        throw new Error('Invalid credentials.');
    }

    // 3. Generate Token
    const payload: AuthPayload = { id: user.id, role: user.role, clientId: user.clientId || undefined };
    const token = generateToken(payload);

    // Remove hash before returning user data
    const { passwordHash, ...safeUser } = user;
    return { user: safeUser, token };
};

// --- Get Current User Logic ---
export const findUserById = async (id: number) => {
    const user = await prisma.user.findUnique({
        where: { id },
        select: { // Select only safe fields
            id: true,
            email: true,
            name: true,
            role: true,
            clientId: true,
            createdAt: true
        }
    });

    if (!user) {
        throw new Error('User not found.');
    }
    return user;
};