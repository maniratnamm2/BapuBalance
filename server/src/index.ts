import mongoose from 'mongoose';
import app from './app.ts';

const { MONGODB_URI, JWT_SECRET } = process.env;
if (!MONGODB_URI) {
  throw new Error('MONGODB_URI must be configured');
}
if (!JWT_SECRET || JWT_SECRET.length < 32) {
  throw new Error('JWT_SECRET must be set to at least 32 characters');
}

await mongoose.connect(MONGODB_URI);
const port = Number(process.env.PORT ?? 3001);
const server = app.listen(port, () => {
  console.log(`Baapu Balance API listening on port ${port}`);
});

for (const signal of ['SIGINT', 'SIGTERM'] as const) {
  process.on(signal, () => {
    server.close(() => {
      void mongoose.disconnect().then(() => process.exit(0));
    });
  });
}
