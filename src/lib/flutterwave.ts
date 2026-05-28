// Flutterwave inline checkout helper.
// Loads the Flutterwave v3 script on demand and opens the modal.
// Set VITE_FLW_PUBLIC_KEY in your .env (FLWPUBK-...).
// Verify every transaction SERVER-SIDE before unlocking a plan in production.

import { type CurrencyCode } from './currency';

const PUBLIC_KEY = import.meta.env.VITE_FLW_PUBLIC_KEY as string | undefined;

const SCRIPT_SRC = 'https://checkout.flutterwave.com/v3.js';

declare global {
  interface Window { FlutterwaveCheckout?: (cfg: unknown) => void; }
}

function loadScript(): Promise<void> {
  return new Promise((resolve, reject) => {
    if (window.FlutterwaveCheckout) return resolve();
    const existing = document.querySelector(`script[src="${SCRIPT_SRC}"]`);
    if (existing) {
      existing.addEventListener('load', () => resolve());
      return;
    }
    const s = document.createElement('script');
    s.src = SCRIPT_SRC;
    s.async = true;
    s.onload = () => resolve();
    s.onerror = () => reject(new Error('Failed to load Flutterwave.'));
    document.body.appendChild(s);
  });
}

export interface PayArgs {
  email: string;
  amount: number;
  currency: CurrencyCode; // 'USD' | 'NGN' | 'EUR'
  planName: string;
  onSuccess: (txRef: string) => void;
  onClose?: () => void;
}

export async function payWithFlutterwave({
  email, amount, currency, planName, onSuccess, onClose,
}: PayArgs): Promise<void> {
  if (!PUBLIC_KEY) {
    throw new Error('Flutterwave public key missing. Set VITE_FLW_PUBLIC_KEY in your .env.');
  }
  await loadScript();
  const txRef = `kdpai-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

  // NGN supports the widest set of local options; cards work across all three.
  const paymentOptions =
    currency === 'NGN' ? 'card,banktransfer,ussd' : 'card';

  window.FlutterwaveCheckout!({
    public_key: PUBLIC_KEY,
    tx_ref: txRef,
    amount,
    currency,
    payment_options: paymentOptions,
    customer: { email },
    customizations: {
      title: 'KDP Atelier',
      description: `Upgrade to the ${planName} plan`,
    },
    callback: (resp: { status?: string; transaction_id?: string }) => {
      // In production: send transaction_id + tx_ref to your backend and call
      // Flutterwave's verify endpoint before unlocking the plan.
      if (resp.status === 'successful' || resp.status === 'completed') {
        onSuccess(txRef);
      }
    },
    onclose: () => onClose?.(),
  });
}