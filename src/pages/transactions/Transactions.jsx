import { useMemo, useState } from "react";
import { FiPlus, FiX } from "react-icons/fi";

import TransactionSummary from "./components/TransactionSummary";
import TransactionFilters from "./components/TransactionFilters";
import TransactionList from "./components/TransactionList";
import TransactionForm from "./components/TransactionForm";

import useTransactionStore from "../../stores/transactionStore";

/**
 * Transactions page.
 * Manages transaction filtering, adding, editing, and deleting.
 * Shared transaction data is managed by the Zustand store.
 */
function Transactions() {
  // Read shared transaction data and actions from Zustand
  const transactions = useTransactionStore((state) => state.transactions);

  const addTransaction = useTransactionStore((state) => state.addTransaction);

  const deleteTransaction = useTransactionStore(
    (state) => state.deleteTransaction,
  );

  const updateTransaction = useTransactionStore(
    (state) => state.updateTransaction,
  );

  // Controls transaction form visibility
  const [showForm, setShowForm] = useState(false);

  // Stores the transaction currently being edited
  const [editingTransaction, setEditingTransaction] = useState(null);

  // Stores the current filter values
  const [filters, setFilters] = useState({
    search: "",
    type: "all",
    category: "all",
    date: "all",
  });

  // Updates a single filter without affecting the others
  function handleFilterChange(name, value) {
    setFilters((previousFilters) => ({
      ...previousFilters,
      [name]: value,
    }));
  }

  // Checks whether a transaction matches the selected date filter
  function matchesDateFilter(transactionDate, filter) {
    if (filter === "all") return true;

    const transactionDateValue = new Date(transactionDate);
    const now = new Date();

    if (Number.isNaN(transactionDateValue.getTime())) return false;

    const startOfToday = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate(),
    );

    const startOfTransactionDay = new Date(
      transactionDateValue.getFullYear(),
      transactionDateValue.getMonth(),
      transactionDateValue.getDate(),
    );

    if (filter === "today") {
      return startOfTransactionDay.getTime() === startOfToday.getTime();
    }

    if (filter === "week") {
      const startOfWeek = new Date(startOfToday);
      const dayOfWeek = (startOfToday.getDay() + 6) % 7;

      startOfWeek.setDate(startOfWeek.getDate() - dayOfWeek);

      return transactionDateValue >= startOfWeek && transactionDateValue <= now;
    }

    if (filter === "month") {
      return (
        transactionDateValue.getMonth() === now.getMonth() &&
        transactionDateValue.getFullYear() === now.getFullYear()
      );
    }

    if (filter === "year") {
      return transactionDateValue.getFullYear() === now.getFullYear();
    }

    return true;
  }

  // Returns transactions matching all selected filters
  const filteredTransactions = useMemo(() => {
    return transactions.filter((transaction) => {
      const matchesSearch = transaction.title
        .toLowerCase()
        .includes(filters.search.trim().toLowerCase());

      const matchesType =
        filters.type === "all" || transaction.type === filters.type;

      const matchesCategory =
        filters.category === "all" || transaction.category === filters.category;

      const matchesDate = matchesDateFilter(transaction.date, filters.date);

      return matchesSearch && matchesType && matchesCategory && matchesDate;
    });
  }, [transactions, filters]);

  // Opens the form for creating a transaction
  function handleAddTransaction() {
    setEditingTransaction(null);
    setShowForm(true);
  }

  // Opens the form with the selected transaction's data
  function handleEditTransaction(transaction) {
    setEditingTransaction(transaction);
    setShowForm(true);
  }

  // Adds a new transaction to the shared store
  function handleSubmitTransaction(transactionData) {
    if (editingTransaction) {
      updateTransaction(editingTransaction.id, transactionData);
    } else {
      addTransaction(transactionData);
    }

    setShowForm(false);
    setEditingTransaction(null);
  }

  // Closes the form and clears the editing selection
  function handleCloseForm() {
    setShowForm(false);
    setEditingTransaction(null);
  }

  return (
    <div className="space-y-8">
      {/* Page heading and add transaction button */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground sm:text-3xl">
            تراکنش‌ها
          </h1>

          <p className="mt-2 text-sm text-muted">
            مدیریت درآمدها و هزینه‌های شخصی
          </p>
        </div>

        <button
          type="button"
          onClick={handleAddTransaction}
          className="flex items-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-medium text-white transition-opacity hover:opacity-90"
        >
          <FiPlus size={18} />
          ثبت تراکنش جدید
        </button>
      </div>

      {/* Financial summary based on all transactions */}
      <TransactionSummary transactions={transactions} />

      {/* Transaction search and filters */}
      <TransactionFilters
        filters={filters}
        onFilterChange={handleFilterChange}
      />

      {/* Filtered transaction list */}
      <TransactionList
        transactions={filteredTransactions}
        onDelete={deleteTransaction}
        onEdit={handleEditTransaction}
      />

      {/* Add and edit transaction form */}
      {showForm && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              handleCloseForm();
            }
          }}
        >
          <div className="relative my-auto w-full max-w-xl rounded-2xl border border-border bg-surface p-5 shadow-xl sm:p-6">
            <button
              type="button"
              onClick={handleCloseForm}
              className="absolute left-4 top-4 rounded-lg p-2 text-muted transition-colors hover:bg-surface-secondary"
              aria-label="بستن فرم"
            >
              <FiX size={20} />
            </button>

            <h2 className="mb-6 text-lg font-bold text-foreground">
              {editingTransaction ? "ویرایش تراکنش" : "ثبت تراکنش جدید"}
            </h2>

            <TransactionForm
              initialData={editingTransaction}
              onSubmit={handleSubmitTransaction}
              onClose={handleCloseForm}
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default Transactions;
