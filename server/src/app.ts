import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import helmet from 'helmet';
import { rateLimit } from 'express-rate-limit';
import { authRouter } from './routes/auth.ts';
import { transactionsRouter } from './routes/transactions.ts';
import { errorHandler } from './middleware/errorHandler.ts';

const app = express();
const configuredOrigin = process.env.CLIENT_ORIGIN;
if (process.env.NODE_ENV === 'production' && !configuredOrigin) {
  throw new Error('CLIENT_ORIGIN must be configured in production');
}
const allowedOrigin = configuredOrigin ?? 'http://localhost:5173';

app.disable('x-powered-by');
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      ...helmet.contentSecurityPolicy.getDefaultDirectives(),
      'style-src': ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
      'font-src': ["'self'", 'https://fonts.gstatic.com'],
    },
  },
}));
app.use(cors({ origin: allowedOrigin, credentials: true }));
app.use(express.json({ limit: '20kb' }));
app.use(cookieParser());

app.get('/api/health', (_request, response) => response.json({ status: 'ok' }));
app.use('/api/auth', rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
}), authRouter);
app.use('/api/transactions', transactionsRouter);
app.use('/api', (_request, response) => response.status(404).json({ message: 'API route not found' }));

if (process.env.NODE_ENV === 'production') {
  const currentDirectory = path.dirname(fileURLToPath(import.meta.url));
  const distDirectory = path.resolve(currentDirectory, '../../dist');
  app.use(express.static(distDirectory));
  app.get('/{*path}', (request, response, next) => {
    if (request.path.startsWith('/api/')) {
      next();
      return;
    }
    response.sendFile(path.join(distDirectory, 'index.html'));
  });
}

app.use(errorHandler);

export default app;
