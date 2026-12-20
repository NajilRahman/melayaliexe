import { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { env } from '../config/env';

export interface AuthPayload {
  userId: string;
  email: string;
  role: 'owner' | 'editor';
  name: string;
}

export interface AuthenticatedRequest extends Request {
  admin?: AuthPayload;
}

export function requireAdmin(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): void {
  try {
    const cookieToken = req.cookies?.malayali_admin_token;
    const authHeader = req.headers.authorization;
    const bearerToken =
      authHeader && authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';

    const token = cookieToken || bearerToken;
    if (!token) {
      res.status(401).json({ success: false, message: 'Unauthorized: Missing admin token' });
      return;
    }

    const decoded = jwt.verify(token, env.jwtSecret) as AuthPayload;
    req.admin = decoded;
    next();
  } catch {
    res.status(401).json({ success: false, message: 'Unauthorized: Invalid or expired session' });
  }
}
