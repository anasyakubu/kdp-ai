import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Sparkles, FileText, Search, ListOrdered, LayoutTemplate, Megaphone,
  Lock, Loader2, Copy, Check, Settings, Zap,
} from 'lucide-react';
import { useApp } from '../lib/store';
import { TOOLS, type Tool, type ToolId, planById, type PlanId } from '../lib/plans';
import { generate } from '../lib/openai';
import { Markdown } from '../components/Markdown';

const ICONS: Record<ToolId, typeof Sparkles> = {
  title: Sparkles, blurb: FileText, keywords: Search,
  outline: ListOrdered, description: LayoutTemplate, ads: Megaphone,
};

const RANK: Record<PlanId, number> = { free: 0, author: 1, studio: 2 };

export function Workspace() {
  const { email, plan, apiKey, setApiKey, creditsLeft, spendCredit } = useApp();
  const nav = useNavigate();
  const [active, setActive] = useState<Tool>(TOOLS[0]);
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  if (!email) { nav('/login'); return null; }

  const left = creditsLeft();
  const locked = RANK[plan] < RANK[active.minPlan];
  const noCredits = left === 0;

  const run = async () => {
    if (!input.trim()) { setError('Describe your book first.'); return; }
    setLoading(true); setError(''); setOutput('');
    try {
      const { text } = await generate(apiKey, active.system, `Book idea: ${input.trim()}`);
      setOutput(text);
      spendCredit();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  };

  const copy = () => {
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="mx-auto grid max-w-6xl gap-6 px-5 py-8 md:grid-cols-[260px_1fr]">
      {/* sidebar */}
      <aside className="space-y-1.5">
        <div className="mb-4 border-2 border-ink bg-paper2 p-4">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs text-ink2">PLAN</span>
            <button onClick={() => setShowSettings((s) => !s)} className="text-ink2 hover:text-ink">
              <Settings size={15} />
            </button>
          </div>
          <p className="mt-1 font-display text-xl font-700">{planById(plan).name}</p>
          <div className="mt-2 flex items-center gap-1.5 font-mono text-xs">
            <Zap size={12} className="text-accent" />
            {left === -1 ? 'Unlimited credits' : `${left} credits left`}
          </div>
          <Link to="/pricing" className="mt-3 block border-2 border-ink py-1.5 text-center text-xs font-500 transition-all hover:bg-ink hover:text-paper">
            Upgrade
          </Link>
        </div>

        {TOOLS.map((t) => {
          const Icon = ICONS[t.id];
          const isLocked = RANK[plan] < RANK[t.minPlan];
          const sel = active.id === t.id;
          return (
            <button
              key={t.id}
              onClick={() => { setActive(t); setOutput(''); setError(''); }}
              className={`flex w-full items-center gap-2.5 border-2 px-3 py-2.5 text-left text-sm transition-all ${
                sel ? 'border-ink bg-ink text-paper' : 'border-transparent hover:border-ink'
              }`}
            >
              <Icon size={16} className={sel ? '' : 'text-accent'} />
              <span className="flex-1 font-500">{t.name}</span>
              {isLocked && <Lock size={13} className="opacity-60" />}
            </button>
          );
        })}
      </aside>

      {/* main */}
      <section>
        {showSettings && (
          <div className="mb-5 border-2 border-ink bg-paper2 p-5 rise">
            <h3 className="font-display text-lg font-600">OpenAI API key</h3>
            <p className="mt-1 text-sm text-ink2">
              Stored only in this browser. For production, route requests through your own backend instead.
            </p>
            <input
              type="password"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="sk-..."
              className="mt-3 w-full border-2 border-ink bg-paper px-3 py-2 font-mono text-sm outline-none focus:bg-paper2"
            />
          </div>
        )}

        <div className="border-2 border-ink bg-paper p-6">
          <h1 className="font-display text-2xl font-700">{active.name}</h1>
          <p className="mt-1 text-ink2">{active.desc}</p>

          {locked ? (
            <div className="mt-6 border-2 border-dashed border-ink bg-paper2 p-8 text-center">
              <Lock size={26} className="mx-auto text-accent" />
              <p className="mt-3 font-display text-lg font-600">
                Available on the {planById(active.minPlan).name} plan
              </p>
              <p className="mt-1 text-sm text-ink2">Upgrade to unlock this tool.</p>
              <Link to="/pricing" className="mt-4 inline-block bg-ink px-5 py-2.5 text-sm font-500 text-paper shadow-flatsm transition-all hover:-translate-y-0.5">
                View plans
              </Link>
            </div>
          ) : (
            <>
              <label className="mt-6 block font-mono text-xs text-ink2">YOUR BOOK</label>
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="e.g. A beginner's guide to container gardening for small apartments"
                rows={3}
                className="mt-1.5 w-full resize-none border-2 border-ink bg-paper px-4 py-3 outline-none focus:bg-paper2"
              />

              <button
                onClick={run}
                disabled={loading || noCredits}
                className="mt-4 flex items-center gap-2 bg-ink px-6 py-3 font-500 text-paper shadow-flatsm transition-all hover:-translate-y-0.5 hover:shadow-flat disabled:translate-y-0 disabled:opacity-50 disabled:shadow-flatsm"
              >
                {loading ? <><Loader2 size={16} className="animate-spin" /> Generating…</>
                  : noCredits ? 'No credits left'
                  : <><Sparkles size={16} /> Generate</>}
              </button>
              {noCredits && (
                <p className="mt-2 text-sm text-accent">
                  You're out of credits this cycle. <Link to="/pricing" className="underline">Upgrade</Link> for more.
                </p>
              )}
              {error && <p className="mt-3 border-2 border-accent bg-accent/10 px-3 py-2 text-sm text-accent">{error}</p>}
            </>
          )}
        </div>

        {output && (
          <div className="mt-5 border-2 border-ink bg-paper2 p-6 rise">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs text-ink2">OUTPUT</span>
              <button onClick={copy} className="flex items-center gap-1.5 text-xs text-ink2 hover:text-ink">
                {copied ? <><Check size={13} className="text-sage" /> Copied</> : <><Copy size={13} /> Copy</>}
              </button>
            </div>
            <div className="mt-3">
              <Markdown text={output} />
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
