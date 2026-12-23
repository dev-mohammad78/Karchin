/**
 * Formats a date using the Persian (Jalali) calendar.
 * Returns a localized date string in Persian.
 */
function formatPersianDate(date) {
  return new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(date));
}

export default formatPersianDate;
