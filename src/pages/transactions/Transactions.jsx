import { useState } from "react";

import TransactionSummary from "./components/TransactionSummary";
import TransactionFilters from "./components/TransactionFilters";
import TransactionList from "./components/TransactionList";
import TransactionForm from "./components/TransactionForm";

/**
 * Transactions page.
 * Manages transaction records, filtering, summaries, and form visibility.
 */
function Transactions() {
  // Controls the visibility of the transaction form
  const [isFormOpen, setIsFormOpen] = useState(false);
  // Stores the transaction currently being edited
  const [editingTransaction, setEditingTransaction] = useState(null);

  // Stores transaction records temporarily
  const [transactions, setTransactions] = useState([]);

  // Stores the selected transaction filters
  const [filters, setFilters] = useState({
    search: "",
    type: "all",
    category: "all",
    date: "all",
  });

  // Opens the form with the selected transaction for editing.
  function handleEditTransaction(transaction) {
    setEditingTransaction(transaction);
    setIsFormOpen(true);
  }

  // Adds a new transaction to the list
  function addTransaction(transactionData) {
    const newTransaction = {
      id: Date.now(),
      ...transactionData,
      date: new Date().toISOString(),
    };

    setTransactions((previous) => [newTransaction, ...previous]);
    setIsFormOpen(false);
  }

  // Deletes a transaction using its unique ID.
  function deleteTransaction(transactionId) {
    setTransactions((previous) =>
      previous.filter((transaction) => transaction.id !== transactionId),
    );
  }

  // Updates an existing transaction using its unique ID.
  function updateTransaction(updatedData) {
    setTransactions((previous) =>
      previous.map((transaction) =>
        transaction.id === editingTransaction.id
          ? { ...transaction, ...updatedData }
          : transaction,
      ),
    );

    setEditingTransaction(null);
    setIsFormOpen(false);
  }

  // Updates one filter without changing the others
  function updateFilter(name, value) {
    setFilters((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  // Checks whether a transaction belongs to the selected date range
  function matchesDateFilter(transactionDate, selectedRange) {
    if (selectedRange === "all") return true;

    const date = new Date(transactionDate);
    const now = new Date();

    // Get the start of today
    const today = new Date(now);
    today.setHours(0, 0, 0, 0);

    if (selectedRange === "today") {
      return date >= today;
    }

    // Get the start of the current week (Monday)
    if (selectedRange === "week") {
      const startOfWeek = new Date(today);
      const day = startOfWeek.getDay();
      const daysSinceMonday = (day + 6) % 7;

      startOfWeek.setDate(startOfWeek.getDate() - daysSinceMonday);

      return date >= startOfWeek;
    }

    // Get the start of the current month
    if (selectedRange === "month") {
      const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

      return date >= startOfMonth;
    }

    // Get the start of the current year
    if (selectedRange === "year") {
      const startOfYear = new Date(now.getFullYear(), 0, 1);

      return date >= startOfYear;
    }

    return true;
  }

  // Apply all selected filters to the transaction list
  const filteredTransactions = transactions.filter((transaction) => {
    const matchesSearch =
      transaction.title
        .toLowerCase()
        .includes(filters.search.trim().toLowerCase()) ||
      transaction.category
        .toLowerCase()
        .includes(filters.search.trim().toLowerCase());

    const matchesType =
      filters.type === "all" || transaction.type === filters.type;

    const matchesCategory =
      filters.category === "all" || transaction.category === filters.category;

    const matchesDate = matchesDateFilter(transaction.date, filters.date);

    return matchesSearch && matchesType && matchesCategory && matchesDate;
  });

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">تراکنش‌ها</h1>
          <p className="mt-1 text-sm text-muted">
            مدیریت درآمدها و هزینه‌های شخصی
          </p>
        </div>

        <button
          onClick={() => setIsFormOpen(true)}
          className="rounded-xl bg-primary px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-primary/90"
        >
          افزودن تراکنش
        </button>
      </div>

      {/* Financial Summary */}
      <TransactionSummary transactions={transactions} />

      {/* Transaction Filters */}
      <TransactionFilters filters={filters} onFilterChange={updateFilter} />

      {/* Filtered Transaction Records */}
      <TransactionList
        transactions={filteredTransactions}
        onDelete={deleteTransaction}
        onEdit={handleEditTransaction}
      />

      {/* Transaction Form Modal */}
      {isFormOpen && (
        <TransactionForm
          onClose={() => {
            setIsFormOpen(false);
            setEditingTransaction(null);
          }}
          onSubmit={editingTransaction ? updateTransaction : addTransaction}
          initialData={editingTransaction}
        />
      )}
    </div>
  );
}

export default Transactions;
