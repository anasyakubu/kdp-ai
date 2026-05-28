import { Link, useLocation, useNavigate } from 'react-router-dom';
import { BookOpen, LogOut } from 'lucide-react';
import { useApp } from '../lib/store';
import { planById } from '../lib/plans';

export function Navbar() {
  const { email, plan, logout, creditsLeft } = useApp();
  const loc = useLocation();
  const nav = useNavigate();
  const left = creditsLeft();

  const link = (to: string, label: string) => (
    <Link
      to={to}
      className={`text-sm transition-colors ${
        loc.pathname === to ? 'text-ink' : 'text-ink2 hover:text-ink'
      }`}
    >
      {label}
    </Link>
  );

  return (
    <header className="sticky top-0 z-40 border-b-2 border-ink bg-paper/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5">
        <Link to="/" className="flex items-center gap-2">
          <span className="grid h-8 w-8 place-items-center bg-ink text-paper">
            <BookOpen size={17} strokeWidth={2.2} />
          </span>
          <span className="font-display text-lg font-700 tracking-tight">KDP Atelier</span>
        </Link>

        <nav className="flex items-center gap-6">
          {email && link('/app', 'Workspace')}
          {link('/pricing', 'Pricing')}
          {email ? (
            <div className="flex items-center gap-3">
              <span className="hidden font-mono text-xs text-ink2 sm:inline">
                {planById(plan).name} · {left === -1 ? '∞' : left} left
              </span>
              <button
                onClick={() => { logout(); nav('/'); }}
                className="flex items-center gap-1.5 border-2 border-ink px-3 py-1.5 text-xs font-500 transition-all hover:bg-ink hover:text-paper"
              >
                <LogOut size={13} /> Sign out
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="bg-ink px-4 py-2 text-sm font-500 text-paper shadow-flatsm transition-all hover:-translate-y-0.5 hover:shadow-flat"
            >
              Sign in
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
