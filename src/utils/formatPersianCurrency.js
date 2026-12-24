// Format financial amounts using Persian number formatting
const formatCurrency = (amount) =>
  new Intl.NumberFormat("fa-IR").format(amount);

export default formatCurrency;
