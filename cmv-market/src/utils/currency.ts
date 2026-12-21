export const FREE_DELIVERY_THRESHOLD = 50_000;
export const STANDARD_DELIVERY_FEE = 3_500;

const nairaFormatter = new Intl.NumberFormat('en-NG', {
  style: 'currency',
  currency: 'NGN',
  minimumFractionDigits: 0,
  maximumFractionDigits: 0
});

export function formatNaira(value: number): string {
  return nairaFormatter.format(value);
}