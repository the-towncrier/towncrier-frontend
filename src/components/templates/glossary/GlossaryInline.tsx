import React, { useMemo, useState } from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** The story text with key terms underlined; tap one to see its meaning. */
export function GlossaryInline({ story }: TemplateProps) {
  const [open, setOpen] = useState<string | null>(null);
  const pattern = useMemo(() => {
    const esc = story.terms.map((t) => t.term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    return esc.length ? new RegExp(`(${esc.join('|')})`, 'gi') : null;
  }, [story.terms]);
  const meaning = (w: string) => story.terms.find((t) => t.term.toLowerCase() === w.toLowerCase())?.meaning;
  const def = open ? story.terms.find((t) => t.term === open) : null;
  return (
    <section className="w-full bg-crierlight px-6 py-16 text-ink md:py-24">
      <div className="mx-auto max-w-[720px]">
        <p className="font-mono text-xs text-crier">Tap an underlined word</p>
        <div className="mt-6 space-y-6 text-[19px] leading-[1.8] text-ink/85">
          {story.body.map((p, i) =>
          <p key={i}>
              {pattern ?
            p.split(pattern).map((part, k) => {
              const m = meaning(part);
              if (!m) return <React.Fragment key={k}>{part}</React.Fragment>;
              const term = story.terms.find((t) => t.term.toLowerCase() === part.toLowerCase())!.term;
              return (
                <button key={k} type="button" onClick={() => setOpen(term)} className={`rounded px-0.5 font-semibold underline decoration-crier decoration-2 underline-offset-4 ${open === term ? 'bg-tc-sun' : ''}`}>{part}</button>);

            }) :
            p}
            </p>
          )}
        </div>
        <div className="sticky bottom-4 mt-8 min-h-[88px] rounded-[20px] bg-crier p-5 text-white" aria-live="polite">
          {def ? <><p className="font-tight text-lg font-bold">{def.term}</p><p className="text-white/85">{def.meaning}</p></> : <p className="text-white/70">Meanings appear here.</p>}
        </div>
      </div>
    </section>);

}