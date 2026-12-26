import bcrypt from 'bcryptjs';
import type { Request, Response } from 'express';
import jwt, { type SignOptions } from 'jsonwebtoken';
import { env } from '../config/env';
import { AppError } from '../middleware/errorHandler';
import { User } from '../models/User';

export async function login(req: Request, res: Response): Promise<void> {
  const { email, password } = req.body as { email: string; password: string };

  const user = await User.findOne({ email: email.toLowerCase() });
  if (!user) {
    throw new AppError(401, 'Invalid email or password');
  }

  const isMatch = await bcrypt.compare(password, user.passwordHash);
  if (!isMatch) {
    throw new AppError(401, 'Invalid email or password');
  }

  const signOptions: SignOptions = {
    expiresIn: env.JWT_EXPIRES_IN as SignOptions['expiresIn'],
  };

  const token = jwt.sign(
    {
      sub: String(user._id),
      email: user.email,
      role: user.role,
    },
    env.JWT_SECRET,
    signOptions
  );

  res.json({
    token,
    user: {
      id: String(user._id),
      email: user.email,
      role: user.role,
    },
  });
}

export async function getMe(req: Request, res: Response): Promise<void> {
  res.json({ user: req.user });
}
