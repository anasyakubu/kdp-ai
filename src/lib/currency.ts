// Currency support for KDP Atelier — USD, NGN (Naira), EUR (Euro).
//
// Prices are set PER CURRENCY (not live-converted) so they stay clean and
// intentional — e.g. ₦15,000 rather than a jittery ₦14,873 from an FX feed.
// Adjust the numbers in PRICES to taste.

import { type PlanId } from './plans';

export type CurrencyCode = 'USD' | 'NGN' | 'EUR';

export interface Currency {
  code: CurrencyCode;
  symbol: string;
  label: string; // shown in the selector
  locale: string; // for Intl number formatting
}

export const CURRENCIES: Currency[] = [
  { code: 'NGN', symbol: '₦', label: 'Naira (₦)', locale: 'en-NG' },
  { code: 'USD', symbol: '$', label: 'US Dollar ($)', locale: 'en-US' },
  { code: 'EUR', symbol: '€', label: 'Euro (€)', locale: 'en-IE' },
];

export const currencyByCode = (c: CurrencyCode) =>
  CURRENCIES.find((x) => x.code === c)!;

// Monthly price for each plan in each currency.
export const PRICES: Record<PlanId, Record<CurrencyCode, number>> = {
  free: { USD: 0, NGN: 0, EUR: 0 },
  author: { USD: 19, NGN: 15000, EUR: 18 },
  studio: { USD: 49, NGN: 39000, EUR: 46 },
};

export function priceOf(plan: PlanId, currency: CurrencyCode): number {
  return PRICES[plan][currency];
}

// Format an amount with the right symbol/grouping. No decimals for whole
// amounts (typical for NGN); two decimals only when the value isn't whole.
export function formatPrice(amount: number, currency: CurrencyCode): string {
  const cur = currencyByCode(currency);
  const hasFraction = amount % 1 !== 0;
  const formatted = new Intl.NumberFormat(cur.locale, {
    minimumFractionDigits: hasFraction ? 2 : 0,
    maximumFractionDigits: hasFraction ? 2 : 0,
  }).format(amount);
  return `${cur.symbol}${formatted}`;
}