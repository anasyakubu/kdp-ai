import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen } from 'lucide-react';
import { useApp } from '../lib/store';

export function Login() {
  const { login } = useApp();
  const nav = useNavigate();
  const [email, setEmail] = useState('');
  const [err, setErr] = useState('');

  const submit = () => {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setErr('Enter a valid email address.');
      return;
    }
    login(email);
    nav('/app');
  };

  return (
    <div className="grid min-h-[calc(100vh-58px)] md:grid-cols-2">
      <div className="hidden flex-col justify-between border-r-2 border-ink bg-ink p-12 text-paper md:flex">
        <div className="flex items-center gap-2">
          <span className="grid h-8 w-8 place-items-center bg-paper text-ink"><BookOpen size={17} /></span>
          <span className="font-display text-lg font-700">KDP Atelier</span>
        </div>
        <div>
          <p className="font-display text-4xl font-600 leading-tight">
            "The blank page<br />never stood a chance."
          </p>
          <p className="mt-4 font-mono text-sm text-paper2/70">— Your future self, after publishing</p>
        </div>
        <p className="font-mono text-xs text-paper2/50">No password demo · your session stays on this device</p>
      </div>

      <div className="flex items-center justify-center px-6 py-16">
        <div className="w-full max-w-sm rise">
          <h1 className="font-display text-3xl font-700">Welcome back</h1>
          <p className="mt-1 text-ink2">Sign in to open your workspace.</p>

          <label className="mt-8 block font-mono text-xs text-ink2">EMAIL</label>
          <input
            value={email}
            onChange={(e) => { setEmail(e.target.value); setErr(''); }}
            onKeyDown={(e) => e.key === 'Enter' && submit()}
            placeholder="you@author.com"
            className="mt-1.5 w-full border-2 border-ink bg-paper px-4 py-3 outline-none focus:bg-paper2"
          />
          {err && <p className="mt-2 text-sm text-accent">{err}</p>}

          <button
            onClick={submit}
            className="mt-5 w-full bg-ink py-3.5 font-500 text-paper shadow-flatsm transition-all hover:-translate-y-0.5 hover:shadow-flat"
          >
            Continue
          </button>
          <p className="mt-4 text-center text-xs text-ink2">
            Demo sign-in — no account or password required.
          </p>
        </div>
      </div>
    </div>
  );
}
