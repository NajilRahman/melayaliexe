import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { z } from 'zod';
import { AdminUser } from '../models/AdminUser';
import { env } from '../config/env';
import { AuthenticatedRequest } from '../middlewares/authMiddleware';

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export async function loginAdmin(req: Request, res: Response): Promise<void> {
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ success: false, message: 'Valid email and password are required.' });
    return;
  }

  const user = await AdminUser.findOne({ email: parsed.data.email.toLowerCase() });
  if (!user) {
    res.status(401).json({ success: false, message: 'Invalid email or password.' });
    return;
  }

  const valid = await user.comparePassword(parsed.data.password);
  if (!valid) {
    res.status(401).json({ success: false, message: 'Invalid email or password.' });
    return;
  }

  user.lastLoginAt = new Date();
  await user.save();

  const token = jwt.sign(
    {
      userId: user._id.toString(),
      email: user.email,
      role: user.role,
      name: user.name,
    },
    env.jwtSecret,
    { expiresIn: '7d' }
  );

  res.cookie('malayali_admin_token', token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: env.nodeEnv === 'production',
    maxAge: 7 * 24 * 60 * 60 * 1000,
    path: '/',
  });

  res.json({
    success: true,
    token,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      lastLoginAt: user.lastLoginAt,
    },
  });
}

export async function logoutAdmin(_req: Request, res: Response): Promise<void> {
  res.clearCookie('malayali_admin_token', { path: '/' });
  res.json({ success: true, message: 'Logged out' });
}

export async function getMe(req: AuthenticatedRequest, res: Response): Promise<void> {
  if (!req.admin) {
    res.status(401).json({ success: false, message: 'Unauthorized' });
    return;
  }
  res.json({ success: true, user: req.admin });
}

export async function changePassword(req: AuthenticatedRequest, res: Response): Promise<void> {
  if (!req.admin) {
    res.status(401).json({ success: false, message: 'Unauthorized' });
    return;
  }

  const schema = z.object({
    currentPassword: z.string().min(6),
    newPassword: z.string().min(8),
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ success: false, message: 'New password must be at least 8 characters.' });
    return;
  }

  const user = await AdminUser.findById(req.admin.userId);
  if (!user || !(await user.comparePassword(parsed.data.currentPassword))) {
    res.status(400).json({ success: false, message: 'Current password is incorrect.' });
    return;
  }

  user.passwordHash = await bcrypt.hash(parsed.data.newPassword, 10);
  await user.save();

  res.json({ success: true, message: 'Password updated successfully.' });
}
