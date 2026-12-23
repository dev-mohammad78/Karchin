import { useState } from "react";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Bar, Line } from "react-chartjs-2";

import {
  FiArrowDownLeft,
  FiArrowUpRight,
  FiCheckSquare,
  FiDollarSign,
  FiPlus,
  FiClock,
} from "react-icons/fi";
import { useNavigate } from "react-router-dom";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Tooltip,
  Legend,
);

/**
 * Dashboard page.
 * Displays financial summaries, charts, recent transactions, and daily tasks.
 */
function Dashboard() {
  // Temporary dashboard summary data
  const summaryCards = [
    {
      title: "موجودی کل",
      value: "۲۵,۸۰۰,۰۰۰",
      unit: "تومان",
      icon: FiDollarSign,
      iconStyle: "bg-primary/10 text-primary",
    },
    {
      title: "درآمد کل",
      value: "۳۵,۰۰۰,۰۰۰",
      unit: "تومان",
      icon: FiArrowDownLeft,
      iconStyle: "bg-success/10 text-success",
    },
    {
      title: "هزینه کل",
      value: "۹,۲۰۰,۰۰۰",
      unit: "تومان",
      icon: FiArrowUpRight,
      iconStyle: "bg-danger/10 text-danger",
    },
    {
      title: "وظایف فعال",
      value: "۱۲",
      unit: "وظیفه",
      icon: FiCheckSquare,
      iconStyle: "bg-warning/10 text-warning",
    },
  ];

  // Temporary financial chart data
  const months = ["مهر", "آبان", "آذر", "دی", "بهمن", "اسفند"];

  const incomeData = [
    18000000, 22000000, 25000000, 20000000, 28000000, 32000000,
  ];

  const expenseData = [
    9000000, 12000000, 14000000, 11000000, 15000000, 17000000,
  ];

  // Format chart values using Persian number formatting
  const formatCurrency = (value) =>
    new Intl.NumberFormat("fa-IR").format(value) + " تومان";

  // Get the actual CSS variable value from the active theme
  const getThemeColor = (variable) =>
    getComputedStyle(document.documentElement)
      .getPropertyValue(variable)
      .trim();

  // Shared chart options
  const commonChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "bottom",
        align: "center",
        rtl: true,
        labels: {
          color: getThemeColor("--foreground"),
          usePointStyle: true,
          boxWidth: 8,
          padding: 30,
          font: {
            family: "Vazirmatn",
          },
        },
      },
      tooltip: {
        rtl: true,
        textDirection: "rtl",
        titleFont: { family: "Vazirmatn" },
        bodyFont: { family: "Vazirmatn" },
        callbacks: {
          label: (context) =>
            `${context.dataset.label}: ${formatCurrency(context.parsed.y)}`,
        },
      },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: {
          color: getThemeColor("--foreground"),
          font: { family: "Vazirmatn" },
        },
        border: { display: false },
      },
      y: {
        beginAtZero: true,
        grid: { color: getThemeColor("--border") },
        ticks: {
          color: getThemeColor("--foreground"),
          font: { family: "Vazirmatn" },
          callback: (value) =>
            new Intl.NumberFormat("fa-IR", {
              notation: "compact",
            }).format(value),
        },
        border: {
          display: false,
          dash: [4, 4],
        },
      },
    },
  };

  // Bar chart configuration
  const barChartData = {
    labels: months,
    datasets: [
      {
        label: "درآمد",
        data: incomeData,
        backgroundColor: "#8B5CF6",
        borderRadius: 6,
        barPercentage: 0.6,
      },
      {
        label: "هزینه",
        data: expenseData,
        backgroundColor: "#C9F49B",
        borderRadius: 6,
        barPercentage: 0.6,
      },
    ],
  };

  // Line chart configuration
  const lineChartData = {
    labels: months,
    datasets: [
      {
        label: "درآمد",
        data: incomeData,
        borderColor: "#8B5CF6",
        backgroundColor: "#8B5CF6",
        tension: 0.4,
        pointRadius: 4,
      },
      {
        label: "هزینه",
        data: expenseData,
        borderColor: "#C9F49B",
        backgroundColor: "#C9F49B",
        tension: 0.4,
        pointRadius: 4,
      },
    ],
  };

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

  // Stores daily tasks and their completion status
  const [todayTasks, setTodayTasks] = useState([
    { id: 1, title: "بررسی و تکمیل پروژه کارچین", completed: true },
    { id: 2, title: "مطالعه React و Zustand", completed: false },
    { id: 3, title: "تمرین طراحی رابط کاربری", completed: false },
    { id: 4, title: "بررسی هزینه‌های روزانه", completed: true },
  ]);

  // Controls the visibility of the new task form
  const [showTaskForm, setShowTaskForm] = useState(false);

  // Stores the title of the new task
  const [newTaskTitle, setNewTaskTitle] = useState("");

  // Toggles a task's completion status
  function toggleTask(taskId) {
    setTodayTasks((previousTasks) =>
      previousTasks.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task,
      ),
    );
  }

  // Adds a new task to the list
  function addTask(event) {
    event.preventDefault();

    const trimmedTitle = newTaskTitle.trim();

    if (!trimmedTitle) return;

    setTodayTasks((previousTasks) => [
      ...previousTasks,
      {
        id: Date.now(),
        title: trimmedTitle,
        completed: false,
      },
    ]);

    setNewTaskTitle("");
    setShowTaskForm(false);
  }

  return (
    <div className="space-y-8">
      {/* Dashboard header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground sm:text-3xl">
          داشبورد
        </h1>
        <p className="mt-2 text-sm text-muted">
          خلاصه‌ای از وضعیت مالی و فعالیت‌های شخصی شما
        </p>
      </div>

      {/* Summary cards */}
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

      {/* Financial charts */}
      <section className="space-y-4">
        <h2 className="text-lg font-bold text-foreground">گزارش مالی</h2>

        <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
          <div className="min-w-0 rounded-2xl border border-border bg-surface p-4 sm:p-6">
            <h3 className="mb-6 font-semibold text-foreground">
              مقایسه درآمد و هزینه
            </h3>
            <div className="relative h-64 w-full sm:h-72">
              <Bar data={barChartData} options={commonChartOptions} />
            </div>
          </div>

          <div className="min-w-0 rounded-2xl border border-border bg-surface p-4 sm:p-6">
            <h3 className="mb-6 font-semibold text-foreground">
              روند مالی ماهانه
            </h3>
            <div className="relative h-64 w-full sm:h-72">
              <Line data={lineChartData} options={commonChartOptions} />
            </div>
          </div>
        </div>
      </section>

      {/* Recent transactions and today's tasks */}
      <section className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        {/* Recent transactions */}
        <div className="min-w-0 rounded-2xl border border-border bg-surface p-5 sm:p-6">
          <div className="mb-6 flex items-center justify-between gap-3">
            <div>
              <h2 className="font-bold text-foreground">آخرین تراکنش‌ها</h2>
              <p className="mt-1 text-xs text-muted">
                آخرین فعالیت‌های مالی شما
              </p>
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

        {/* Today's tasks */}
        <div className="min-w-0 rounded-2xl border border-border bg-surface p-5 sm:p-6">
          {/* Section header */}
          <div className="mb-6 flex items-center justify-between gap-3">
            <div>
              <h2 className="font-bold text-foreground">وظایف امروز</h2>
              <p className="mt-1 text-xs text-muted">
                کارهایی که برای امروز برنامه‌ریزی کرده‌اید
              </p>
            </div>

            <button
              onClick={() => setShowTaskForm((previous) => !previous)}
              className="flex items-center gap-2 rounded-lg bg-primary/10 px-3 py-2 text-xs font-medium text-primary transition-colors hover:bg-primary/20"
            >
              <FiPlus size={15} />
              افزودن
            </button>
          </div>

          {/* New task form */}
          {showTaskForm && (
            <form onSubmit={addTask} className="mb-5 flex gap-2">
              <input
                type="text"
                value={newTaskTitle}
                onChange={(event) => setNewTaskTitle(event.target.value)}
                placeholder="عنوان وظیفه جدید..."
                className="min-w-0 flex-1 rounded-xl border border-border bg-background px-3 py-2 text-sm text-foreground outline-none focus:border-primary"
                autoFocus
              />

              <button
                type="submit"
                className="rounded-xl bg-primary px-4 py-2 text-sm font-medium text-white hover:opacity-90"
              >
                ثبت
              </button>
            </form>
          )}

          {/* Task list */}
          <div className="space-y-4">
            {todayTasks.map((task) => (
              <button
                key={task.id}
                type="button"
                onClick={() => toggleTask(task.id)}
                className="flex w-full items-center gap-3 text-right"
              >
                <span
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                    task.completed
                      ? "border-primary bg-primary text-white"
                      : "border-border"
                  }`}
                >
                  {task.completed && <FiCheckSquare size={13} />}
                </span>

                <span
                  className={`min-w-0 text-sm ${
                    task.completed
                      ? "text-muted line-through"
                      : "text-foreground"
                  }`}
                >
                  {task.title}
                </span>
              </button>
            ))}
          </div>

          {/* Task completion summary */}
          <div className="mt-6 flex items-center gap-2 border-t border-border pt-4 text-xs text-muted">
            <FiClock size={14} />

            <span>
              {todayTasks.filter((task) => task.completed).length} از{" "}
              {todayTasks.length} وظیفه انجام شده
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Dashboard;
