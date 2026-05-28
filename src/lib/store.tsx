import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { type PlanId, planById } from './plans';
import { type CurrencyCode } from './currency';

interface AppState {
  email: string | null;
  plan: PlanId;
  creditsUsed: number;
  apiKey: string;
  currency: CurrencyCode;
  login: (email: string) => void;
  logout: () => void;
  setPlan: (p: PlanId) => void;
  spendCredit: () => void;
  setApiKey: (k: string) => void;
  setCurrency: (c: CurrencyCode) => void;
  creditsLeft: () => number; // -1 unlimited
}

const Ctx = createContext<AppState | null>(null);
const KEY = 'kdp_ai_state';

interface Persisted {
  email: string | null;
  plan: PlanId;
  creditsUsed: number;
  apiKey: string;
  currency: CurrencyCode;
}

function load(): Persisted {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return { currency: 'NGN', ...JSON.parse(raw) };
  } catch { /* ignore */ }
  return { email: null, plan: 'free', creditsUsed: 0, apiKey: '', currency: 'NGN' };
}

export function AppProvider({ children }: { children: ReactNode }) {
  const init = load();
  const [email, setEmail] = useState<string | null>(init.email);
  const [plan, setPlanState] = useState<PlanId>(init.plan);
  const [creditsUsed, setCreditsUsed] = useState(init.creditsUsed);
  const [apiKey, setApiKeyState] = useState(init.apiKey);
  const [currency, setCurrencyState] = useState<CurrencyCode>(init.currency);

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify({ email, plan, creditsUsed, apiKey, currency }));
  }, [email, plan, creditsUsed, apiKey, currency]);

  const creditsLeft = () => {
    const max = planById(plan).credits;
    if (max === -1) return -1;
    return Math.max(0, max - creditsUsed);
  };

  const value: AppState = {
    email, plan, creditsUsed, apiKey, currency,
    login: (e) => setEmail(e),
    logout: () => { setEmail(null); },
    setPlan: (p) => { setPlanState(p); setCreditsUsed(0); },
    spendCredit: () => setCreditsUsed((c) => c + 1),
    setApiKey: (k) => setApiKeyState(k),
    setCurrency: (c) => setCurrencyState(c),
    creditsLeft,
  };

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useApp() {
  const c = useContext(Ctx);
  if (!c) throw new Error('useApp must be used within AppProvider');
  return c;
}