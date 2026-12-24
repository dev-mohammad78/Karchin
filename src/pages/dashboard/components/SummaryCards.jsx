import {
  FiArrowDownLeft,
  FiArrowUpRight,
  FiCheckSquare,
  FiDollarSign,
} from "react-icons/fi";

import formatCurrency from "../../../utils/formatPersianCurrency";

/**
 * SummaryCards component.
 * Displays financial summaries and active task counts received from Dashboard.
 */
function SummaryCards({
  balance = 25800000,
  income = 35000000,
  expenses = 9200000,
  activeTasks = 12,
}) {

  // Summary card configuration
  const summaryCards = [
    {
      title: "موجودی کل",
      value: formatCurrency(balance),
      unit: "تومان",
      icon: FiDollarSign,
      iconStyle: "bg-primary/10 text-primary",
    },
    {
      title: "درآمد کل",
      value: formatCurrency(income),
      unit: "تومان",
      icon: FiArrowDownLeft,
      iconStyle: "bg-success/10 text-success",
    },
    {
      title: "هزینه کل",
      value: formatCurrency(expenses),
      unit: "تومان",
      icon: FiArrowUpRight,
      iconStyle: "bg-danger/10 text-danger",
    },
    {
      title: "وظایف فعال",
      value: new Intl.NumberFormat("fa-IR").format(activeTasks),
      unit: "وظیفه",
      icon: FiCheckSquare,
      iconStyle: "bg-warning/10 text-warning",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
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
                {card.value}
              </span>

              <span className="text-xs text-muted">{card.unit}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default SummaryCards;
