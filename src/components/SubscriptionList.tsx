import React, { useState } from 'react';
import { useTransactions } from '../context/TransactionContext';
import { ChevronDown, Calendar } from 'lucide-react';

const SubscriptionList: React.FC = () => {
    const { subscriptions } = useTransactions();
    const [isOpen, setIsOpen] = useState(true);

    const totalMonthly = subscriptions.reduce((acc, sub) => {
        return acc + (sub.billingCycle === 'monthly' ? sub.amount : sub.amount / 12);
    }, 0);

    return (
        <div className="glass-card p-6 rounded-2xl transition-all duration-300">
            <div
                className="flex items-center justify-between cursor-pointer"
                onClick={() => setIsOpen(!isOpen)}
            >
                <div>
                    <h3 className="text-lg font-display font-semibold text-white">Active Subscriptions</h3>
                    <p className="text-xs text-slate-400 mt-1">
                        Total Monthly: <span className="text-white font-medium">₹{totalMonthly.toLocaleString()}</span>
                    </p>
                </div>
                <div className="flex items-center gap-3">
                    {/* Mini Avatars when collapsed */}
                    {!isOpen && (
                        <div className="flex -space-x-2">
                            {subscriptions.slice(0, 3).map((sub) => (
                                <div key={sub.id} className="h-8 w-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-xs text-white uppercase font-bold">
                                    {sub.name.substring(0, 2)}
                                </div>
                            ))}
                            {subscriptions.length > 3 && (
                                <div className="h-8 w-8 rounded-full bg-slate-700 border border-slate-600 flex items-center justify-center text-xs text-white font-bold">
                                    +{subscriptions.length - 3}
                                </div>
                            )}
                        </div>
                    )}
                    <ChevronDown className={`text-slate-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                </div>
            </div>

            {isOpen && (
                <div className="mt-6 space-y-3 animate-fade-in">
                    {subscriptions.length === 0 ? (
                        <div className="text-center py-4 text-slate-500 text-sm">No subscriptions added</div>
                    ) : (
                        subscriptions.map(sub => (
                            <div key={sub.id} className="group flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors">
                                <div className="flex items-center gap-4">
                                    <div className="h-10 w-10 rounded-lg bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold text-sm uppercase">
                                        {sub.name.substring(0, 2)}
                                    </div>
                                    <div>
                                        <h4 className="font-medium text-white text-sm">{sub.name}</h4>
                                        <div className="flex items-center gap-2 text-xs text-slate-400">
                                            <Calendar className="w-3 h-3" />
                                            <span>{new Date(sub.nextBillingDate).toLocaleDateString()}</span>
                                            {/* Renewal Logic check could go here */}
                                        </div>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <h4 className="font-semibold text-white text-sm">₹{sub.amount}</h4>
                                    <p className="text-xs text-slate-500 capitalize">{sub.billingCycle}</p>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            )}
        </div>
    );
};

export default SubscriptionList;
