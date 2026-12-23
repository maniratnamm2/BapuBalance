import React, { useState } from 'react';
import { useTransactions } from '../../context/TransactionContext';
import type { TransactionType } from '../../context/TransactionContext';
import { PlusCircle, MinusCircle } from 'lucide-react';

const TransactionForm: React.FC = () => {
    const { addTransaction } = useTransactions();
    const [type, setType] = useState<TransactionType>('expense');
    const [amount, setAmount] = useState('');
    const [category, setCategory] = useState('');
    const [description, setDescription] = useState('');
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!amount || !category || !Number.isFinite(Number(amount)) || Number(amount) <= 0) {
            setError('Enter a valid amount and category.');
            return;
        }

        setError(null);
        try {
            await addTransaction({ type, amount: Number(amount), category, description, date });
        } catch (submitError) {
            setError(submitError instanceof Error ? submitError.message : 'Could not save transaction.');
            return;
        }

        // Reset form
        setAmount('');
        setCategory('');
        setDescription('');
    };

    const expenseCategories = ['Groceries', 'Transport', 'Entertainment', 'Shopping', 'Utilities', 'Food', 'Other'];
    const incomeCategories = ['Salary', 'Freelance', 'Investments', 'Gift', 'Other'];

    return (
        <div className="glass-card p-6 rounded-2xl">
            <h3 className="text-xl font-display font-bold text-white mb-4 flex items-center gap-2">
                {type === 'expense' ? <MinusCircle className="text-accent-red" /> : <PlusCircle className="text-accent-green" />}
                Add Transaction
            </h3>
            {error && <p role="alert" className="mb-3 text-sm text-ruby">{error}</p>}

            <div className="flex bg-slate-800/50 p-1 rounded-lg mb-4">
                <button
                    onClick={() => setType('expense')}
                    className={`flex-1 py-1.5 text-sm font-medium rounded-md transition-colors ${type === 'expense' ? 'bg-accent-red text-white' : 'text-slate-400 hover:text-white'
                        }`}
                >
                    Expense
                </button>
                <button
                    onClick={() => setType('income')}
                    className={`flex-1 py-1.5 text-sm font-medium rounded-md transition-colors ${type === 'income' ? 'bg-accent-green text-white' : 'text-slate-400 hover:text-white'
                        }`}
                >
                    Income
                </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-xs text-slate-400 mb-1">Amount</label>
                        <input
                            type="number"
                            min="0.01"
                            step="0.01"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            className="w-full bg-slate-900/50 border border-white/10 rounded-lg px-3 py-2 text-white outline-none focus:border-accent-blue transition-colors"
                            placeholder="0.00"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-xs text-slate-400 mb-1">Date</label>
                        <input
                            type="date"
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                            className="w-full bg-slate-900/50 border border-white/10 rounded-lg px-3 py-2 text-white outline-none focus:border-accent-blue transition-colors"
                            required
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-xs text-slate-400 mb-1">Category</label>
                    <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="w-full bg-slate-900/50 border border-white/10 rounded-lg px-3 py-2 text-white outline-none focus:border-accent-blue transition-colors"
                        required
                    >
                        <option value="" disabled>Select Category</option>
                        {(type === 'expense' ? expenseCategories : incomeCategories).map(cat => (
                            <option key={cat} value={cat}>{cat}</option>
                        ))}
                    </select>
                </div>

                <div>
                    <label className="block text-xs text-slate-400 mb-1">Description (Optional)</label>
                    <input
                        type="text"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        className="w-full bg-slate-900/50 border border-white/10 rounded-lg px-3 py-2 text-white outline-none focus:border-accent-blue transition-colors"
                        placeholder="What was this for?"
                    />
                </div>

                <button
                    type="submit"
                    className={`w-full py-2.5 rounded-lg font-semibold text-white transition-all hover:scale-[1.02] active:scale-[0.98] ${type === 'expense' ? 'bg-accent-red shadow-lg shadow-accent-red/20' : 'bg-accent-green shadow-lg shadow-accent-green/20'
                        }`}
                >
                    Add {type === 'expense' ? 'Expense' : 'Income'}
                </button>
            </form>
        </div>
    );
};

export default TransactionForm;
