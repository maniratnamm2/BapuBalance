import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { UserModel } from '../models/User.ts';
import { loginSchema, registerSchema } from '../lib/validation.ts';
import { requireAuth } from '../middleware/auth.ts';

export const authRouter = Router();

const sessionCookie = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'lax' as const,
  path: '/',
  maxAge: 7 * 24 * 60 * 60 * 1000,
};

function createSession(userId: string) {
  const secret = process.env.JWT_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error('JWT_SECRET must be set to at least 32 characters');
  }
  return jwt.sign({}, secret, { subject: userId, expiresIn: '7d' });
}

function toPublicUser(user: { _id: { toString(): string }; name: string; email: string }) {
  return { id: user._id.toString(), name: user.name, email: user.email };
}

authRouter.post('/register', async (request, response) => {
  const input = registerSchema.parse(request.body);
  const passwordHash = await bcrypt.hash(input.password, 12);
  const user = await UserModel.create({
    name: input.name,
    email: input.email,
    passwordHash,
  });
  response.cookie('session', createSession(user.id), sessionCookie);
  response.status(201).json({ user: toPublicUser(user) });
});

authRouter.post('/login', async (request, response) => {
  const input = loginSchema.parse(request.body);
  const user = await UserModel.findOne({ email: input.email }).select('+passwordHash');
  if (!user || !(await bcrypt.compare(input.password, user.get('passwordHash') as string))) {
    response.status(401).json({ message: 'Email or password is incorrect' });
    return;
  }
  response.cookie('session', createSession(user.id), sessionCookie);
  response.json({ user: toPublicUser(user) });
});

authRouter.post('/logout', (_request, response) => {
  response.clearCookie('session', { ...sessionCookie, maxAge: undefined });
  response.json({ message: 'Signed out' });
});

authRouter.get('/me', requireAuth, async (request, response) => {
  const user = await UserModel.findById(request.userId).select('_id name email');
  if (!user) {
    response.clearCookie('session', { ...sessionCookie, maxAge: undefined });
    response.status(401).json({ message: 'Session user no longer exists' });
    return;
  }
  response.json({ user: toPublicUser(user) });
});
