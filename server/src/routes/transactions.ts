import { Router } from 'express';
import { Types } from 'mongoose';
import { TransactionModel } from '../models/Transaction.ts';
import { transactionSchema } from '../lib/validation.ts';
import { requireAuth } from '../middleware/auth.ts';

export const transactionsRouter = Router();

transactionsRouter.use(requireAuth);

function serialize(transaction: {
  _id: { toString(): string };
  date: Date;
  amount: number;
  category: string;
  description?: string;
  type: 'income' | 'expense';
}) {
  return {
    id: transaction._id.toString(),
    date: transaction.date.toISOString().slice(0, 10),
    amount: transaction.amount,
    category: transaction.category,
    description: transaction.description ?? '',
    type: transaction.type,
  };
}

transactionsRouter.get('/', async (request, response) => {
  const records = await TransactionModel.find({ userId: request.userId }).sort({ date: -1, _id: -1 });
  response.json({ transactions: records.map(serialize) });
});

transactionsRouter.post('/', async (request, response) => {
  const input = transactionSchema.parse(request.body);
  const record = await TransactionModel.create({
    ...input,
    date: new Date(`${input.date}T00:00:00.000Z`),
    userId: request.userId,
  });
  response.status(201).json({ transaction: serialize(record) });
});

transactionsRouter.put('/:id', async (request, response) => {
  if (!Types.ObjectId.isValid(request.params.id)) {
    response.status(400).json({ message: 'Invalid transaction ID' });
    return;
  }
  const input = transactionSchema.parse(request.body);
  const record = await TransactionModel.findOneAndUpdate(
    { _id: request.params.id, userId: request.userId },
    { ...input, date: new Date(`${input.date}T00:00:00.000Z`) },
    { returnDocument: 'after', runValidators: true },
  );
  if (!record) {
    response.status(404).json({ message: 'Transaction not found' });
    return;
  }
  response.json({ transaction: serialize(record) });
});

transactionsRouter.delete('/:id', async (request, response) => {
  if (!Types.ObjectId.isValid(request.params.id)) {
    response.status(400).json({ message: 'Invalid transaction ID' });
    return;
  }
  const record = await TransactionModel.findOneAndDelete({
    _id: request.params.id,
    userId: request.userId,
  });
  if (!record) {
    response.status(404).json({ message: 'Transaction not found' });
    return;
  }
  response.status(204).end();
});
