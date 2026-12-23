import { model, Schema, Types } from 'mongoose';

export type TransactionType = 'income' | 'expense';

export interface TransactionInput {
  date: string;
  amount: number;
  category: string;
  description?: string;
  type: TransactionType;
}

export interface TransactionRecord extends TransactionInput {
  id: string;
}

const transactionSchema = new Schema(
  {
    userId: { type: Types.ObjectId, ref: 'User', required: true, index: true },
    date: { type: Date, required: true },
    amount: { type: Number, required: true, min: 0.01, max: 100_000_000 },
    category: { type: String, required: true, trim: true, maxlength: 60 },
    description: { type: String, trim: true, maxlength: 500, default: '' },
    type: { type: String, enum: ['income', 'expense'], required: true },
  },
  { timestamps: true },
);

export const TransactionModel = model('Transaction', transactionSchema);
