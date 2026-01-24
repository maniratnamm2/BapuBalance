import React, { useState } from 'react';
import { useTransactions } from '../context/TransactionContext';
import { Search, Trash2 } from 'lucide-react';

const TransactionList: React.FC = () => {
    const { transactions, deleteTransaction } = useTransactions();
    const [filter, setFilter] = useState('');

    const filtered = transactions.filter(t =>
        t.category.toLowerCase().includes(filter.toLowerCase()) ||
        t.description?.toLowerCase().includes(filter.toLowerCase())
    ).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

    return (
        <div className="glass-card p-6 rounded-2xl">
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-display font-semibold text-white">Recent Transactions</h3>
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                        type="text"
                        placeholder="Search..."
                        value={filter}
                        onChange={(e) => setFilter(e.target.value)}
                        className="bg-slate-900/50 border border-white/10 rounded-lg pl-9 pr-4 py-1.5 text-sm text-white outline-none focus:border-accent-blue w-48"
                    />
                </div>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="text-xs text-slate-400 border-b border-white/5">
                            <th className="py-3 font-medium">Date</th>
                            <th className="py-3 font-medium">Category</th>
                            <th className="py-3 font-medium">Description</th>
                            <th className="py-3 font-medium text-right">Amount</th>
                            <th className="py-3 font-medium text-center">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filtered.length === 0 ? (
                            <tr>
                                <td colSpan={5} className="py-8 text-center text-slate-500 text-sm">No transactions found</td>
                            </tr>
                        ) : (
                            filtered.map((t) => (
                                <tr key={t.id} className="group hover:bg-white/5 transition-colors">
                                    <td className="py-3 text-sm text-slate-300">{new Date(t.date).toLocaleDateString()}</td>
                                    <td className="py-3">
                                        <span className={`inline-flex items-center px-2 py-1 rounded-md text-xs font-medium ${t.type === 'income' ? 'bg-accent-green/10 text-accent-green' : 'bg-slate-800 text-slate-300'
                                            }`}>
                                            {t.category}
                                        </span>
                                    </td>
                                    <td className="py-3 text-sm text-slate-400">{t.description || '-'}</td>
                                    <td className={`py-3 text-sm font-semibold text-right ${t.type === 'income' ? 'text-accent-green' : 'text-white'}`}>
                                        <div className="flex items-center justify-end gap-1">
                                            {t.type === 'income' ? '+' : '-'}₹{t.amount.toLocaleString()}
                                        </div>
                                    </td>
                                    <td className="py-3 text-center">
                                        <button
                                            onClick={() => deleteTransaction(t.id)}
                                            className="text-slate-500 hover:text-accent-red opacity-0 group-hover:opacity-100 transition-all p-1"
                                            title="Delete"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default TransactionList;
