import { create } from "zustand";
import { persist } from "zustand/middleware";

/**
 * Transaction store.
 * Manages and persists transaction data across the application.
 */
const useTransactionStore = create(
  persist(
    (set) => ({
      // Stores all transactions
      transactions: [],

      // Adds a new transaction
      addTransaction: (transactionData) =>
        set((state) => ({
          transactions: [
            ...state.transactions,
            {
              ...transactionData,
              id: Date.now(),
              date: new Date().toISOString(),
            },
          ],
        })),

      // Deletes a transaction by its ID
      deleteTransaction: (transactionId) =>
        set((state) => ({
          transactions: state.transactions.filter(
            (transaction) => transaction.id !== transactionId,
          ),
        })),

      // Updates an existing transaction
      updateTransaction: (transactionId, updatedData) =>
        set((state) => ({
          transactions: state.transactions.map((transaction) =>
            transaction.id === transactionId
              ? { ...transaction, ...updatedData }
              : transaction,
          ),
        })),
    }),
    {
      name: "karchin-transactions",
    },
  ),
);

export default useTransactionStore;
