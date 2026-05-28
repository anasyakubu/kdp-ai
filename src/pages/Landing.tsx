import { Link } from 'react-router-dom';
import { ArrowUpRight, Sparkles, Search, FileText, ListOrdered, LayoutTemplate, Megaphone } from 'lucide-react';

const tools = [
  { icon: Sparkles, name: 'Title Studio', t: 'Browse-stopping titles tuned for KDP search.' },
  { icon: FileText, name: 'Blurb Writer', t: 'Back-cover copy that turns browsers into buyers.' },
  { icon: Search, name: 'Keyword Research', t: 'Seven buyer-intent keywords and the right categories.' },
  { icon: ListOrdered, name: 'Outline Generator', t: 'A logical chapter-by-chapter skeleton in seconds.' },
  { icon: LayoutTemplate, name: 'A+ Content', t: 'Skimmable, benefit-led product page modules.' },
  { icon: Megaphone, name: 'Ads & Launch', t: 'Sponsored headlines and a launch email, written.' },
];

export function Landing() {
  return (
    <div className="mx-auto max-w-6xl px-5">
      {/* hero */}
      <section className="grid gap-10 py-16 md:grid-cols-12 md:py-24">
        <div className="md:col-span-7 rise">
          <span className="inline-block border-2 border-ink px-3 py-1 font-mono text-xs">
            FOR AMAZON KDP AUTHORS
          </span>
          <h1 className="mt-6 font-display text-5xl font-700 leading-[0.95] tracking-tight md:text-7xl">
            Write, title, and<br />
            launch your book<br />
            <span className="italic text-accent">with AI on call.</span>
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-ink2">
            A focused studio of AI tools for self-publishers — from the first
            spark of a title to the ad copy that sells it. Built for the
            Kindle Direct Publishing workflow.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              to="/login"
              className="group flex items-center gap-2 bg-ink px-6 py-3.5 font-500 text-paper shadow-flat transition-all hover:-translate-y-1 hover:translate-x-[-2px]"
            >
              Start free
              <ArrowUpRight size={18} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <Link to="/pricing" className="border-b-2 border-ink pb-0.5 font-500 hover:text-accent hover:border-accent">
              See plans
            </Link>
          </div>
        </div>

        <div className="md:col-span-5 rise" style={{ animationDelay: '.1s' }}>
          <div className="relative">
            <div className="absolute inset-0 translate-x-3 translate-y-3 border-2 border-ink bg-sage/10" />
            <div className="relative border-2 border-ink bg-paper2 p-6">
              <p className="font-mono text-xs text-ink2">PROMPT</p>
              <p className="mt-1 font-display text-lg">"A productivity book for overwhelmed freelancers"</p>
              <div className="my-4 h-px bg-ink/20" />
              <p className="font-mono text-xs text-ink2">GENERATED TITLES</p>
              <ul className="mt-2 space-y-2 text-sm">
                <li className="border-l-2 border-accent pl-3"><b>The Calm Hustle</b> — Get More Done Without Burning Out</li>
                <li className="border-l-2 border-sage pl-3"><b>Free & Focused</b> — A Freelancer's System for Deep Work</li>
                <li className="border-l-2 border-ink pl-3"><b>Off the Clock</b> — Reclaim Your Day, One Block at a Time</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* tools */}
      <section className="py-12">
        <h2 className="font-display text-3xl font-600">Everything a self-publisher needs.</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map((t, i) => (
            <div
              key={t.name}
              className="rise border-2 border-ink bg-paper p-5 transition-all hover:-translate-y-1 hover:shadow-flatsm"
              style={{ animationDelay: `${i * 0.05}s` }}
            >
              <t.icon size={22} className="text-accent" strokeWidth={1.8} />
              <h3 className="mt-3 font-display text-lg font-600">{t.name}</h3>
              <p className="mt-1 text-sm text-ink2">{t.t}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="my-16 border-2 border-ink bg-ink p-10 text-paper">
        <h2 className="font-display text-3xl font-600 md:text-4xl">Ready to ship your next title?</h2>
        <p className="mt-2 max-w-lg text-paper2/80">Start on the free plan, upgrade when you're ready to publish at scale.</p>
        <Link to="/login" className="mt-6 inline-flex items-center gap-2 bg-accent px-6 py-3 font-500 text-paper transition-transform hover:-translate-y-1">
          Create your workspace <ArrowUpRight size={18} />
        </Link>
      </section>
    </div>
  );
}
