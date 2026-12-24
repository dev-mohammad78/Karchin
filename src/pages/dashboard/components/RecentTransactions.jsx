import { useNavigate } from "react-router-dom";
import { FiArrowDownLeft, FiArrowUpRight, FiArrowLeft } from "react-icons/fi";

import formatCurrency from "../../../utils/formatPersianCurrency";

/**
 * RecentTransactions component.
 * Displays the latest transactions received through props.
 * Provides navigation to the complete transactions page.
 */
function RecentTransactions({ transactions = [] }) {
  const navigate = useNavigate();

  // Navigate to the full transactions page
  function handleViewAll() {
    navigate("/transactions");
  }

  return (
    <section className="min-w-0 rounded-2xl border border-border bg-surface p-5 sm:p-6">
      <div className="mb-5 flex items-center justify-between gap-3">
        <div>
          <h2 className="font-bold text-foreground">تراکنش‌های اخیر</h2>
          <p className="mt-1 text-xs text-muted">
            آخرین درآمدها و هزینه‌های ثبت‌شده
          </p>
        </div>

        <button
          onClick={handleViewAll}
          className="flex shrink-0 items-center gap-1 text-xs font-medium text-primary transition-opacity hover:opacity-75"
        >
          مشاهده همه
          <FiArrowLeft size={15} />
        </button>
      </div>

      {transactions.length === 0 ? (
        <p className="py-8 text-center text-sm text-muted">
          هنوز تراکنشی ثبت نشده است.
        </p>
      ) : (
        <div className="divide-y divide-border">
          {transactions.map((transaction) => {
            const isIncome = transaction.type === "income";
            const TransactionIcon = isIncome ? FiArrowDownLeft : FiArrowUpRight;

            return (
              <div
                key={transaction.id}
                className="flex min-w-0 items-center justify-between gap-3 py-4 first:pt-0 last:pb-0"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                      isIncome
                        ? "bg-success/10 text-success"
                        : "bg-danger/10 text-danger"
                    }`}
                  >
                    <TransactionIcon size={19} />
                  </div>

                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-foreground">
                      {transaction.title}
                    </p>

                    <p className="mt-1 text-xs text-muted">
                      {transaction.category} · {transaction.date}
                    </p>
                  </div>
                </div>

                <p
                  className={`shrink-0 text-sm font-semibold tabular-nums ${
                    isIncome ? "text-success" : "text-danger"
                  }`}
                >
                  {isIncome ? "+" : "−"}
                  {formatCurrency(transaction.amount)}
                  <span className="mr-1 text-xs font-normal">تومان</span>
                </p>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}

export default RecentTransactions;
