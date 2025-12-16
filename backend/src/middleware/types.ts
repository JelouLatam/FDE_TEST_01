import { Request } from "express";
import { Role } from "@prisma/client";

//Define the encode shape in JWT
export interface JwtPayload {
    id: number;
    role: Role;
    clientId?: number;
}

export interface AuthenticatedRequest extends Request {
    user?: JwtPayload;
}