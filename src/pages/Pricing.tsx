import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check } from 'lucide-react';
import { useApp } from '../lib/store';
import { PLANS, type PlanId } from '../lib/plans';
import { payWithFlutterwave } from '../lib/flutterwave';
import { CURRENCIES, priceOf, formatPrice } from '../lib/currency';

export function Pricing() {
  const { email, plan, setPlan, currency, setCurrency } = useApp();
  const nav = useNavigate();
  const [busy, setBusy] = useState<PlanId | null>(null);
  const [msg, setMsg] = useState('');

  const choose = async (id: PlanId, name: string) => {
    if (!email) { nav('/login'); return; }
    if (id === plan) return;

    const amount = priceOf(id, currency);
    if (amount === 0) { setPlan(id); setMsg(`Switched to the ${name} plan.`); return; }

    setBusy(id);
    setMsg('');
    try {
      await payWithFlutterwave({
        email,
        amount,
        currency,
        planName: name,
        onSuccess: () => {
          setPlan(id);
          setBusy(null);
          setMsg(`Payment received — you're on ${name}. 🎉`);
        },
        onClose: () => setBusy(null),
      });
    } catch (e) {
      setBusy(null);
      setMsg(e instanceof Error ? e.message : 'Payment could not start.');
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-5 py-16">
      <div className="text-center">
        <span className="font-mono text-xs text-ink2">PRICING</span>
        <h1 className="mt-2 font-display text-4xl font-700 md:text-5xl">Pick a plan that ships books.</h1>
        <p className="mt-3 text-ink2">Upgrade anytime. Payments handled securely by Flutterwave.</p>
      </div>

      {/* currency selector */}
      <div className="mt-8 flex justify-center">
        <div className="inline-flex border-2 border-ink">
          {CURRENCIES.map((c, i) => (
            <button
              key={c.code}
              onClick={() => setCurrency(c.code)}
              className={`px-4 py-2 text-sm font-500 transition-all ${i > 0 ? 'border-l-2 border-ink' : ''
                } ${currency === c.code ? 'bg-ink text-paper' : 'hover:bg-paper2'}`}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      {msg && (
        <p className="mx-auto mt-6 w-fit border-2 border-sage bg-sage/10 px-4 py-2 text-sm text-sage">{msg}</p>
      )}

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {PLANS.map((p) => {
          const current = plan === p.id;
          const featured = p.id === 'author';
          const amount = priceOf(p.id, currency);
          return (
            <div
              key={p.id}
              className={`relative flex flex-col border-2 border-ink p-7 ${featured ? 'bg-ink text-paper shadow-flat' : 'bg-paper'
                }`}
            >
              {featured && (
                <span className="absolute -top-3 left-7 bg-accent px-3 py-1 font-mono text-xs text-paper">
                  MOST POPULAR
                </span>
              )}
              <h3 className="font-display text-2xl font-700">{p.name}</h3>
              <p className={`mt-1 text-sm ${featured ? 'text-paper2/70' : 'text-ink2'}`}>{p.blurb}</p>
              <div className="mt-5 flex items-end gap-1">
                <span className="font-display text-5xl font-700">{formatPrice(amount, currency)}</span>
                <span className={`mb-1.5 text-sm ${featured ? 'text-paper2/70' : 'text-ink2'}`}>/mo</span>
              </div>

              <ul className="mt-6 flex-1 space-y-2.5">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm">
                    <Check size={16} className={featured ? 'mt-0.5 text-accent' : 'mt-0.5 text-sage'} strokeWidth={2.5} />
                    <span className={featured ? 'text-paper2/90' : 'text-ink2'}>{f}</span>
                  </li>
                ))}
              </ul>

              <button
                disabled={current || busy === p.id}
                onClick={() => choose(p.id, p.name)}
                className={`mt-7 py-3 font-500 transition-all disabled:opacity-50 ${featured
                    ? 'bg-accent text-paper hover:-translate-y-0.5'
                    : 'border-2 border-ink hover:bg-ink hover:text-paper'
                  }`}
              >
                {current ? 'Current plan' : busy === p.id ? 'Opening checkout…' : amount === 0 ? 'Switch to free' : `Upgrade to ${p.name}`}
              </button>
            </div>
          );
        })}
      </div>

      <p className="mt-10 text-center font-mono text-xs text-ink2">
        Test mode — use Flutterwave test cards. Always verify transactions server-side before unlocking access in production.
      </p>
    </div>
  );
}