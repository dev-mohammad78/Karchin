import { FiSearch, FiFilter } from "react-icons/fi";

/**
 * TransactionFilters component.
 * Provides controlled search and filter controls for transactions.
 */
function TransactionFilters({ filters, onFilterChange }) {
  return (
    <div className="rounded-2xl border border-border bg-surface p-5">
      {/* Filter Header */}
      <div className="mb-5 flex items-center gap-2">
        <FiFilter size={18} className="text-primary" />
        <h2 className="font-semibold text-foreground">جستجو و فیلتر</h2>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {/* Search */}
        <div className="relative">
          <FiSearch
            size={18}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted"
          />

          <input
            type="text"
            value={filters.search}
            onChange={(event) => onFilterChange("search", event.target.value)}
            placeholder="جستجوی تراکنش..."
            className="w-full rounded-xl border border-border bg-background py-3 pr-10 pl-4 text-sm text-foreground outline-none transition-colors placeholder:text-muted focus:border-primary"
          />
        </div>

        {/* Transaction Type */}
        <select
          value={filters.type}
          onChange={(event) => onFilterChange("type", event.target.value)}
          className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none focus:border-primary"
        >
          <option value="all">همه تراکنش‌ها</option>
          <option value="income">درآمدها</option>
          <option value="expense">هزینه‌ها</option>
        </select>

        {/* Category */}
        <select
          value={filters.category}
          onChange={(event) => onFilterChange("category", event.target.value)}
          className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none focus:border-primary"
        >
          <option value="all">همه دسته‌بندی‌ها</option>
          <option value="خوراک">خوراک</option>
          <option value="حمل‌ونقل">حمل‌ونقل</option>
          <option value="قبوض">قبوض</option>
          <option value="حقوق">حقوق</option>
          <option value="خرید">خرید</option>
          <option value="سایر">سایر</option>
        </select>

        {/* Date Range */}
        <select
          value={filters.date}
          onChange={(event) => onFilterChange("date", event.target.value)}
          className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none focus:border-primary"
        >
          <option value="all">تمام زمان‌ها</option>
          <option value="today">امروز</option>
          <option value="week">این هفته</option>
          <option value="month">این ماه</option>
          <option value="year">امسال</option>
        </select>
      </div>
    </div>
  );
}

export default TransactionFilters;
