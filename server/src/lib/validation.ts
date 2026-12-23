import { z } from 'zod';

const passwordSchema = z.string().min(10).max(72).refine(
  (password) => Buffer.byteLength(password, 'utf8') <= 72,
  'Password must be at most 72 bytes',
);

export const registerSchema = z.object({
  name: z.string().trim().min(1).max(80),
  email: z.string().trim().email().max(254).transform((email) => email.toLowerCase()),
  password: passwordSchema,
}).strict();

export const loginSchema = z.object({
  email: z.string().trim().email().max(254).transform((email) => email.toLowerCase()),
  password: z.string().min(1).max(72).refine(
    (password) => Buffer.byteLength(password, 'utf8') <= 72,
    'Password must be at most 72 bytes',
  ),
}).strict();

export const transactionSchema = z.object({
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).refine((value) => {
    const parsed = new Date(`${value}T00:00:00.000Z`);
    return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
  }, 'Date must be a valid calendar date'),
  amount: z.number().finite().positive().max(100_000_000),
  category: z.string().trim().min(1).max(60),
  description: z.string().trim().max(500).optional().default(''),
  type: z.enum(['income', 'expense']),
}).strict();
