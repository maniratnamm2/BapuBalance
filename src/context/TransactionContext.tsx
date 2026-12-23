import { useDispatch, useSelector } from 'react-redux';
import { addSubscription, createTransaction, deleteSubscription, fetchTransactions, removeTransaction, updateTransaction } from '../store/transactionSlice';
import type { AppDispatch, RootState } from '../store/store';
import type { Subscription, Transaction } from '../types/transaction';

export type { Subscription, Transaction, TransactionType } from '../types/transaction';

export const useTransactions = () => {
    const dispatch = useDispatch<AppDispatch>();
    const { transactions, subscriptions, loading, error } = useSelector((state: RootState) => state.transactions);

    return {
        transactions,
        subscriptions,
        loading,
        error,
        currency: '₹',
        fetchTransactions: () => dispatch(fetchTransactions()),
        addTransaction: (transaction: Omit<Transaction, 'id'>) => dispatch(createTransaction(transaction)).unwrap(),
        updateTransaction: (transaction: Transaction) => dispatch(updateTransaction(transaction)).unwrap(),
        deleteTransaction: (id: string) => dispatch(removeTransaction(id)),
        addSubscription: (subscription: Omit<Subscription, 'id'>) => dispatch(addSubscription(subscription)),
        deleteSubscription: (id: string) => dispatch(deleteSubscription(id)),
    };
};
