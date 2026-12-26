import { useMemo } from "react";
import { startOfMonth, subMonths } from "date-fns-jalali";

import SummaryCards from "./components/SummaryCards";
import FinancialCharts from "./components/FinancialCharts";
import RecentTransactions from "./components/RecentTransactions";
import TodayTasks from "./components/TodayTasks";

import useTaskStore from "../../stores/taskStore";
import useTransactionStore from "../../stores/transactionStore";
import {
  getPersianMonthKey,
  formatPersianMonth,
} from "../../utils/persianCalendar";

/**
 * Dashboard page.
 * Displays financial summaries, charts, recent transactions, and daily tasks.
 * Financial information is calculated from the shared Zustand transaction store.
 */
function Dashboard() {
  // Read all transactions from the shared store
  const transactions = useTransactionStore((state) => state.transactions);

  // Calculate total income, expenses, and current balance
  const financialSummary = useMemo(() => {
    const income = transactions
      .filter((transaction) => transaction.type === "income")
      .reduce((total, transaction) => total + transaction.amount, 0);

    const expenses = transactions
      .filter((transaction) => transaction.type === "expense")
      .reduce((total, transaction) => total + transaction.amount, 0);

    return {
      income,
      expenses,
      balance: income - expenses,
    };
  }, [transactions]);

  // Get the four most recent transactions
  const recentTransactions = useMemo(() => {
    return [...transactions]
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, 4);
  }, [transactions]);

  // Calculate income and expenses for the latest six Persian months
  const monthlyChartData = useMemo(() => {
    const currentMonth = startOfMonth(new Date());

    // Generate the latest six Persian calendar months
    const monthDates = Array.from({ length: 6 }, (_, index) =>
      subMonths(currentMonth, 5 - index),
    );

    // Create Persian month labels for the chart
    const months = monthDates.map(formatPersianMonth);

    // Prepare empty totals for each month
    const monthlyTotals = new Map(
      monthDates.map((date) => [
        getPersianMonthKey(date),
        { income: 0, expenses: 0 },
      ]),
    );

    // Add each transaction to its corresponding Persian month
    transactions.forEach((transaction) => {
      const monthKey = getPersianMonthKey(new Date(transaction.date));
      const monthTotal = monthlyTotals.get(monthKey);

      if (!monthTotal) return;

      if (transaction.type === "income") {
        monthTotal.income += transaction.amount;
      } else if (transaction.type === "expense") {
        monthTotal.expenses += transaction.amount;
      }
    });

    return {
      months,
      incomeData: monthDates.map(
        (date) => monthlyTotals.get(getPersianMonthKey(date)).income,
      ),
      expenseData: monthDates.map(
        (date) => monthlyTotals.get(getPersianMonthKey(date)).expenses,
      ),
    };
  }, [transactions]);

  // Get shared task data and actions from Zustand
  const tasks = useTaskStore((state) => state.tasks);
  const toggleTask = useTaskStore((state) => state.toggleTask);
  const addTask = useTaskStore((state) => state.addTask);

  // Count unfinished tasks
  const activeTasks = tasks.filter((task) => !task.completed).length;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-foreground sm:text-3xl">
          داشبورد
        </h1>

        <p className="mt-2 text-sm text-muted">
          خلاصه‌ای از وضعیت مالی و فعالیت‌های شخصی شما
        </p>
      </div>
      {/* Display financial totals and active task count */}
      <SummaryCards
        balance={financialSummary.balance}
        income={financialSummary.income}
        expenses={financialSummary.expenses}
        activeTasks={activeTasks}
      />

      {/* Display real monthly income and expense data */}
      <FinancialCharts
        months={monthlyChartData.months}
        incomeData={monthlyChartData.incomeData}
        expenseData={monthlyChartData.expenseData}
      />

      {/* Display recent transactions and today's tasks */}
      <section className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        <RecentTransactions transactions={recentTransactions} />
        <TodayTasks
          tasks={tasks}
          onToggleTask={toggleTask}
          onAddTask={(title) => addTask({ title })}
        />
      </section>
    </div>
  );
}

export default Dashboard;
