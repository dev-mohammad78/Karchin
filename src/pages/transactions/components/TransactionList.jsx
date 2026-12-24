import {
  FiArrowDownLeft,
  FiArrowUpRight,
  FiMoreHorizontal,
  FiTrash2,
  FiEdit2,
} from "react-icons/fi";
import formatPersianDate from "../../../utils/formatPersianDate";

/**
 * TransactionList component.
 * Displays transaction records received from the parent page.
 */
function TransactionList({ transactions, onDelete, onEdit }) {
  // Format amounts using Persian number formatting
  const formatCurrency = (amount) =>
    new Intl.NumberFormat("fa-IR").format(amount);

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-surface">
      {/* List Header */}
      <div className="flex items-center justify-between border-b border-border p-5">
        <div>
          <h2 className="font-semibold text-foreground">تمام تراکنش‌ها</h2>
          <p className="mt-1 text-xs text-muted">
            {formatCurrency(transactions.length)} تراکنش ثبت شده
          </p>
        </div>

        <button
          className="rounded-lg p-2 text-muted transition-colors hover:bg-surface-secondary hover:text-foreground"
          aria-label="گزینه‌های بیشتر"
        >
          <FiMoreHorizontal size={20} />
        </button>
      </div>

      {/* Transaction Items */}
      {transactions.length > 0 ? (
        <div className="divide-y divide-border">
          {transactions.map((transaction) => {
            const isIncome = transaction.type === "income";
            const Icon = isIncome ? FiArrowDownLeft : FiArrowUpRight;

            return (
              <div
                key={transaction.id}
                className="flex flex-wrap items-center justify-between gap-4 p-5 transition-colors hover:bg-surface-secondary/50"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                      isIncome
                        ? "bg-success/10 text-success"
                        : "bg-danger/10 text-danger"
                    }`}
                  >
                    <Icon size={20} />
                  </div>

                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-foreground">
                      {transaction.title}
                    </p>
                    <p className="mt-1 text-xs text-muted">
                      {transaction.category} ·
                      {formatPersianDate(transaction.date)}
                    </p>
                  </div>
                </div>

                {/* Transaction Amount and Actions */}
                <div className="flex items-center gap-3">
                  <div className="text-left" dir="ltr">
                    <p
                      className={`text-sm font-bold ${
                        isIncome ? "text-success" : "text-danger"
                      }`}
                    >
                      {isIncome ? "+" : "-"}
                      {formatCurrency(transaction.amount)}
                    </p>

                    <p className="mt-1 text-xs text-muted">تومان</p>
                  </div>

                  {/* Delete Transaction */}
                  <button
                    type="button"
                    onClick={() => onDelete(transaction.id)}
                    className="rounded-lg p-2 text-muted transition-colors hover:bg-danger/10 hover:text-danger"
                    aria-label="حذف تراکنش"
                    title="حذف تراکنش"
                  >
                    <FiTrash2 size={17} />
                  </button>
                  
                  {/* Edit Transaction */}
                  <button
                    type="button"
                    onClick={() => onEdit(transaction)}
                    className="rounded-lg p-2 text-muted transition-colors hover:bg-primary/10 hover:text-primary"
                    aria-label="ویرایش تراکنش"
                    title="ویرایش تراکنش"
                  >
                    <FiEdit2 size={17} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="p-10 text-center">
          <p className="text-sm text-muted">
            {transactions.length === 0
              ? "تراکنشی مطابق فیلترهای انتخاب‌شده پیدا نشد."
              : ""}
          </p>
        </div>
      )}
    </div>
  );
}

export default TransactionList;
