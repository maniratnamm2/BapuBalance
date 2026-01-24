import React, { createContext, useContext } from 'react';
import type { ReactNode } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';

export type TransactionType = 'income' | 'expense';

export interface Transaction {
    id: string;
    date: string;
    amount: number;
    category: string;
    description?: string;
    type: TransactionType;
}

export interface Subscription {
    id: string;
    name: string;
    amount: number;
    billingCycle: 'monthly' | 'yearly';
    nextBillingDate: string;
    logo?: string; // Optional URL or icon name
}

interface TransactionContextType {
    transactions: Transaction[];
    subscriptions: Subscription[];
    addTransaction: (transaction: Omit<Transaction, 'id'>) => void;
    deleteTransaction: (id: string) => void;
    addSubscription: (subscription: Omit<Subscription, 'id'>) => void;
    deleteSubscription: (id: string) => void;
    currency: string;
}

const TransactionContext = createContext<TransactionContextType | undefined>(undefined);

export const TransactionProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [transactions, setTransactions] = useLocalStorage<Transaction[]>('bapu_transactions', []);
    const [subscriptions, setSubscriptions] = useLocalStorage<Subscription[]>('bapu_subscriptions', []);
    const currency = '₹';

    const addTransaction = (t: Omit<Transaction, 'id'>) => {
        const newTransaction = { ...t, id: crypto.randomUUID() };
        setTransactions((prev) => [...prev, newTransaction]);
    };

    const deleteTransaction = (id: string) => {
        setTransactions((prev) => prev.filter((t) => t.id !== id));
    };

    const addSubscription = (s: Omit<Subscription, 'id'>) => {
        const newSub = { ...s, id: crypto.randomUUID() };
        setSubscriptions((prev) => [...prev, newSub]);
    };

    const deleteSubscription = (id: string) => {
        setSubscriptions((prev) => prev.filter((s) => s.id !== id));
    };

    return (
        <TransactionContext.Provider
            value={{
                transactions,
                subscriptions,
                addTransaction,
                deleteTransaction,
                addSubscription,
                deleteSubscription,
                currency,
            }}
        >
            {children}
        </TransactionContext.Provider>
    );
};

export const useTransactions = () => {
    const context = useContext(TransactionContext);
    if (!context) {
        throw new Error('useTransactions must be used within a TransactionProvider');
    }
    return context;
};
