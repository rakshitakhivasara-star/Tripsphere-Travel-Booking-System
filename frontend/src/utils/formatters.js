export const formatCurrencyINR = (amount) => {
  const value = Number(amount || 0);
  return `Rs. ${value.toLocaleString('en-IN')}`;
};
