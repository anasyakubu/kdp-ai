// Minimal, dependency-free markdown -> JSX for AI output (headings, bold,
// bullets, numbered lists, paragraphs). Good enough for our generations.
import { type ReactNode } from 'react';

function inline(text: string): ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g).filter(Boolean);
  return parts.map((p, i) => {
    if (p.startsWith('**') && p.endsWith('**'))
      return <strong key={i} className="font-semibold text-ink">{p.slice(2, -2)}</strong>;
    if (p.startsWith('*') && p.endsWith('*'))
      return <em key={i}>{p.slice(1, -1)}</em>;
    return <span key={i}>{p}</span>;
  });
}

export function Markdown({ text }: { text: string }) {
  const lines = text.split('\n');
  const out: ReactNode[] = [];
  let list: ReactNode[] = [];
  let ordered = false;

  const flush = () => {
    if (!list.length) return;
    const Tag = ordered ? 'ol' : 'ul';
    out.push(
      <Tag key={out.length} className={`my-3 space-y-1.5 pl-5 ${ordered ? 'list-decimal' : 'list-disc'} marker:text-accent`}>
        {list}
      </Tag>,
    );
    list = [];
  };

  lines.forEach((raw, idx) => {
    const line = raw.trimEnd();
    if (!line.trim()) { flush(); return; }

    const h = line.match(/^(#{1,3})\s+(.*)$/);
    if (h) {
      flush();
      const lvl = h[1].length;
      const cls = lvl === 1 ? 'text-xl' : lvl === 2 ? 'text-lg' : 'text-base';
      out.push(<p key={idx} className={`font-display font-600 text-ink mt-4 mb-1 ${cls}`}>{inline(h[2])}</p>);
      return;
    }
    const ol = line.match(/^\d+\.\s+(.*)$/);
    if (ol) { if (!ordered) flush(); ordered = true; list.push(<li key={idx}>{inline(ol[1])}</li>); return; }
    const ul = line.match(/^[-*•]\s+(.*)$/);
    if (ul) { if (ordered) flush(); ordered = false; list.push(<li key={idx}>{inline(ul[1])}</li>); return; }

    flush();
    out.push(<p key={idx} className="my-2 leading-relaxed">{inline(line)}</p>);
  });
  flush();
  return <div className="text-ink2">{out}</div>;
}
