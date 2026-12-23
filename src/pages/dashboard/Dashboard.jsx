import SummaryCards from "./components/SummaryCards";
import FinancialCharts from "./components/FinancialCharts";
import RecentTransactions from "./components/RecentTransactions";
import TodayTasks from "./components/TodayTasks";

/**
 * Dashboard page.
 * Displays financial summaries, charts, recent transactions, and daily tasks.
 */

function Dashboard() {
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
      <SummaryCards />

      {/* Financial charts */}
      <FinancialCharts />

      {/* Recent transactions and today's tasks */}
      <section className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        {/* Recent transactions */}
        <RecentTransactions />

        {/* Today's tasks */}
        <TodayTasks />
      </section>
    </div>
  );
}

export default Dashboard;
