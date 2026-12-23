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

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Tooltip,
  Legend,
);

function FinancialCharts() {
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

  return (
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
  );
}

export default FinancialCharts;
