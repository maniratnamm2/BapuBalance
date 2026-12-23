import type { ErrorRequestHandler } from 'express';
import { MongoServerError } from 'mongodb';
import { ZodError } from 'zod';

export const errorHandler: ErrorRequestHandler = (error, _request, response, next) => {
  void next;
  if (error instanceof ZodError) {
    response.status(400).json({
      message: 'Invalid request',
      issues: error.issues.map(({ path, message }) => ({ path: path.join('.'), message })),
    });
    return;
  }
  if (error instanceof MongoServerError && error.code === 11000) {
    response.status(409).json({ message: 'An account with this email already exists' });
    return;
  }
  if (error instanceof Error && error.name === 'JsonWebTokenError') {
    response.status(401).json({ message: 'Invalid session' });
    return;
  }

  console.error('Request failed', error);
  response.status(500).json({ message: 'An unexpected server error occurred' });
};
