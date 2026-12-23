import { useNavigate } from "react-router-dom";
import { FiArrowDownLeft, FiArrowUpRight } from "react-icons/fi";

function RecentTransactions() {
  // Temporary recent transaction data
  const recentTransactions = [
    {
      id: 1,
      title: "حقوق ماهانه",
      category: "درآمد",
      date: "امروز",
      amount: 10000000,
      type: "income",
    },
    {
      id: 2,
      title: "خرید مواد غذایی",
      category: "خوراک",
      date: "امروز",
      amount: 850000,
      type: "expense",
    },
    {
      id: 3,
      title: "هزینه اینترنت",
      category: "قبض",
      date: "دیروز",
      amount: 250000,
      type: "expense",
    },
    {
      id: 4,
      title: "پروژه فریلنسری",
      category: "درآمد",
      date: "دیروز",
      amount: 3500000,
      type: "income",
    },
  ];
  // Provides navigation between application pages
  const navigate = useNavigate();

  return (
    <div className="min-w-0 rounded-2xl border border-border bg-surface p-5 sm:p-6">
      <div className="mb-6 flex items-center justify-between gap-3">
        <div>
          <h2 className="font-bold text-foreground">آخرین تراکنش‌ها</h2>
          <p className="mt-1 text-xs text-muted">آخرین فعالیت‌های مالی شما</p>
        </div>

        <button
          onClick={() => navigate("/transactions")}
          className="shrink-0 rounded-lg bg-primary/10 px-3 py-2 text-xs font-medium text-primary transition-colors hover:bg-primary/20"
        >
          مشاهده همه
        </button>
      </div>

      <div className="space-y-4">
        {recentTransactions.map((transaction) => {
          const isIncome = transaction.type === "income";

          return (
            <div
              key={transaction.id}
              className="flex items-center justify-between gap-3"
            >
              <div className="flex min-w-0 items-center gap-3">
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                    isIncome
                      ? "bg-success/10 text-success"
                      : "bg-danger/10 text-danger"
                  }`}
                >
                  {isIncome ? (
                    <FiArrowDownLeft size={19} />
                  ) : (
                    <FiArrowUpRight size={19} />
                  )}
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
                className={`shrink-0 text-xs font-semibold sm:text-sm ${
                  isIncome ? "text-success" : "text-danger"
                }`}
              >
                {isIncome ? "+" : "-"}
                {new Intl.NumberFormat("fa-IR").format(transaction.amount)}
                <span className="mr-1 text-[10px]">تومان</span>
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default RecentTransactions;
