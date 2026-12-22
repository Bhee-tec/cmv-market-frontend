
export const FREE_DELIVERY_THRESHOLD = 50_000;
export const STANDARD_DELIVERY_FEE = 3_500;

export function formatCurrency(
  value: number,
  currency: string = 'NGN'
): string {
  return new Intl.NumberFormat('en', {
    style: 'currency',
    currency: currency.toUpperCase(),
    minimumFractionDigits: currency.toUpperCase() === 'NGN' ? 0 : 2,
    maximumFractionDigits: currency.toUpperCase() === 'NGN' ? 0 : 2,
  }).format(value);
}

export function formatNaira(value: number): string {
  return formatCurrency(value, 'NGN');
}
