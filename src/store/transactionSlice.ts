import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { apiRequest } from '../lib/api';
import type { Subscription, Transaction } from '../types/transaction';

type TransactionInput = Omit<Transaction, 'id'>;

interface TransactionState {
    transactions: Transaction[];
    subscriptions: Subscription[];
    loading: boolean;
    error: string | null;
}

const savedSubscriptions = (() => {
    try {
        const saved = localStorage.getItem('bapu_subscriptions');
        return saved ? JSON.parse(saved) as Subscription[] : [];
    } catch {
        return [];
    }
})();

const initialState: TransactionState = {
    transactions: [],
    subscriptions: savedSubscriptions,
    loading: false,
    error: null,
};

export const fetchTransactions = createAsyncThunk('transactions/fetch', async () => {
    const response = await apiRequest<{ transactions: Transaction[] }>('/api/transactions');
    return response.transactions;
});

export const createTransaction = createAsyncThunk('transactions/create', async (input: TransactionInput) => {
    const response = await apiRequest<{ transaction: Transaction }>('/api/transactions', {
        method: 'POST',
        body: JSON.stringify(input),
    });
    return response.transaction;
});

export const updateTransaction = createAsyncThunk(
    'transactions/update',
    async ({ id, ...input }: Transaction) => {
        const response = await apiRequest<{ transaction: Transaction }>(`/api/transactions/${id}`, {
            method: 'PUT',
            body: JSON.stringify(input),
        });
        return response.transaction;
    },
);

export const removeTransaction = createAsyncThunk('transactions/delete', async (id: string) => {
    await apiRequest<void>(`/api/transactions/${id}`, { method: 'DELETE' });
    return id;
});

const transactionSlice = createSlice({
    name: 'transactions',
    initialState,
    reducers: {
        clearTransactions(state) {
            state.transactions = [];
            state.error = null;
        },
        addSubscription(state, action: { payload: Omit<Subscription, 'id'> }) {
            state.subscriptions.push({ ...action.payload, id: crypto.randomUUID() });
            localStorage.setItem('bapu_subscriptions', JSON.stringify(state.subscriptions));
        },
        deleteSubscription(state, action: { payload: string }) {
            state.subscriptions = state.subscriptions.filter((subscription) => subscription.id !== action.payload);
            localStorage.setItem('bapu_subscriptions', JSON.stringify(state.subscriptions));
        },
    },
    extraReducers(builder) {
        builder
            .addCase(fetchTransactions.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchTransactions.fulfilled, (state, action) => {
                state.transactions = action.payload;
                state.loading = false;
            })
            .addCase(fetchTransactions.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message ?? 'Could not load transactions';
            })
            .addCase(createTransaction.fulfilled, (state, action) => {
                state.transactions.unshift(action.payload);
                state.error = null;
            })
            .addCase(createTransaction.rejected, (state, action) => {
                state.error = action.error.message ?? 'Could not create transaction';
            })
            .addCase(updateTransaction.fulfilled, (state, action) => {
                state.transactions = state.transactions.map((transaction) =>
                    transaction.id === action.payload.id ? action.payload : transaction);
                state.error = null;
            })
            .addCase(updateTransaction.rejected, (state, action) => {
                state.error = action.error.message ?? 'Could not update transaction';
            })
            .addCase(removeTransaction.fulfilled, (state, action) => {
                state.transactions = state.transactions.filter((transaction) => transaction.id !== action.payload);
                state.error = null;
            })
            .addCase(removeTransaction.rejected, (state, action) => {
                state.error = action.error.message ?? 'Could not delete transaction';
            });
    },
});

export const { addSubscription, clearTransactions, deleteSubscription } = transactionSlice.actions;
export default transactionSlice.reducer;
