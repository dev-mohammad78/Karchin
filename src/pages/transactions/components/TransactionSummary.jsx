import { FiDollarSign, FiArrowDownLeft, FiArrowUpRight } from "react-icons/fi";

/**
 * TransactionSummary component.
 * Calculates and displays total balance, income, and expenses.
 */
function TransactionSummary({ transactions }) {
  // Calculate total income
  const totalIncome = transactions
    .filter((transaction) => transaction.type === "income")
    .reduce((total, transaction) => total + transaction.amount, 0);

  // Calculate total expenses
  const totalExpenses = transactions
    .filter((transaction) => transaction.type === "expense")
    .reduce((total, transaction) => total + transaction.amount, 0);

  // Calculate the remaining balance
  const balance = totalIncome - totalExpenses;

  // Format amounts using Persian number formatting
  const formatCurrency = (amount) =>
    new Intl.NumberFormat("fa-IR").format(amount);

  // Summary card configuration
  const summaryCards = [
    {
      title: "موجودی کل",
      value: balance,
      icon: FiDollarSign,
      iconStyle: "bg-primary/10 text-primary",
    },
    {
      title: "مجموع درآمد",
      value: totalIncome,
      icon: FiArrowDownLeft,
      iconStyle: "bg-success/10 text-success",
    },
    {
      title: "مجموع هزینه",
      value: totalExpenses,
      icon: FiArrowUpRight,
      iconStyle: "bg-danger/10 text-danger",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {summaryCards.map((card) => {
        const Icon = card.icon;

        return (
          <div
            key={card.title}
            className="rounded-2xl border border-border bg-surface p-5"
          >
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm text-muted">{card.title}</p>

              <div
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${card.iconStyle}`}
              >
                <Icon size={21} />
              </div>
            </div>

            <div className="mt-5 flex items-baseline gap-2">
              <span className="text-2xl font-bold text-foreground">
                {formatCurrency(card.value)}
              </span>
              <span className="text-xs text-muted">تومان</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default TransactionSummary;
