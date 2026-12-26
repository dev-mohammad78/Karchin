/**
 * Returns a unique key for a date's Persian year and month.
 * Used to group transactions by Persian calendar month.
 */
export function getPersianMonthKey(date) {
  const parts = new Intl.DateTimeFormat("en-US-u-ca-persian-nu-latn", {
    year: "numeric",
    month: "numeric",
  }).formatToParts(new Date(date));

  const year = parts.find((part) => part.type === "year").value;
  const month = parts.find((part) => part.type === "month").value;

  return `${year}-${month}`;
}

/**
 * Formats a date as a Persian calendar month name.
 */
export function formatPersianMonth(date) {
  return new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
    month: "long",
  }).format(new Date(date));
}
