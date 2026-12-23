import type { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';

declare module 'express-serve-static-core' {
  interface Request {
    userId?: string;
  }
}

export function requireAuth(request: Request, response: Response, next: NextFunction) {
  const token = request.cookies?.session;
  if (!token) {
    response.status(401).json({ message: 'Authentication required' });
    return;
  }

  try {
    const secret = process.env.JWT_SECRET;
    if (!secret || secret.length < 32) {
      throw new Error('JWT_SECRET must be set to at least 32 characters');
    }
    const payload = jwt.verify(token, secret);
    if (typeof payload === 'string' || typeof payload.sub !== 'string') {
      response.status(401).json({ message: 'Invalid session' });
      return;
    }
    request.userId = payload.sub;
    next();
  } catch {
    response.status(401).json({ message: 'Invalid or expired session' });
  }
}
