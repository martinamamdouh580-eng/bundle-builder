export function formatMoney(value) {
  if (value == null) return '';
  if (value === 0) return 'FREE';
  return `$${value.toFixed(2)}`;
}
