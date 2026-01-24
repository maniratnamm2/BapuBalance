import React, { useState } from 'react';
import { useTransactions } from '../../context/TransactionContext';
import { Repeat } from 'lucide-react';

const SubscriptionForm: React.FC = () => {
    const { addSubscription } = useTransactions();
    const [name, setName] = useState('');
    const [amount, setAmount] = useState('');
    const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');
    const [nextBillingDate, setNextBillingDate] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!amount || !name || !nextBillingDate) return;

        addSubscription({
            name,
            amount: parseFloat(amount),
            billingCycle,
            nextBillingDate,
        });

        // Reset form
        setName('');
        setAmount('');
        setNextBillingDate('');
    };

    return (
        <div className="glass-card p-6 rounded-2xl">
            <h3 className="text-xl font-display font-bold text-white mb-4 flex items-center gap-2">
                <Repeat className="text-accent-purple" />
                Add Subscription
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-xs text-slate-400 mb-1">Service Name</label>
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-slate-900/50 border border-white/10 rounded-lg px-3 py-2 text-white outline-none focus:border-accent-purple transition-colors"
                        placeholder="Netflix, Spotify..."
                        required
                    />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-xs text-slate-400 mb-1">Amount</label>
                        <input
                            type="number"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            className="w-full bg-slate-900/50 border border-white/10 rounded-lg px-3 py-2 text-white outline-none focus:border-accent-purple transition-colors"
                            placeholder="0.00"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-xs text-slate-400 mb-1">Cycle</label>
                        <select
                            value={billingCycle}
                            onChange={(e) => setBillingCycle(e.target.value as 'monthly' | 'yearly')}
                            className="w-full bg-slate-900/50 border border-white/10 rounded-lg px-3 py-2 text-white outline-none focus:border-accent-purple transition-colors"
                        >
                            <option value="monthly">Monthly</option>
                            <option value="yearly">Yearly</option>
                        </select>
                    </div>
                </div>

                <div>
                    <label className="block text-xs text-slate-400 mb-1">Next Billing Date</label>
                    <input
                        type="date"
                        value={nextBillingDate}
                        onChange={(e) => setNextBillingDate(e.target.value)}
                        className="w-full bg-slate-900/50 border border-white/10 rounded-lg px-3 py-2 text-white outline-none focus:border-accent-purple transition-colors"
                        required
                    />
                </div>

                <button
                    type="submit"
                    className="w-full py-2.5 rounded-lg font-semibold text-white bg-accent-purple shadow-lg shadow-accent-purple/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
                >
                    Track Subscription
                </button>
            </form>
        </div>
    );
};

export default SubscriptionForm;
