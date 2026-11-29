import React, { useState } from 'react';
import { CheckIcon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';

/** Mark each word as learned; a meter tracks progress. */
export function GlossaryLearned({ story }: TemplateProps) {
  const [known, setKnown] = useState<string[]>([]);
  const pct = Math.round(known.length / story.terms.length * 100);
  return (
    <section className="w-full bg-ink px-6 py-16 text-bone md:px-14 md:py-20">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 className="font-tight text-4xl font-extrabold tracking-[-0.05em]">Your word bank</h2>
        <p className="font-anton text-5xl text-tc-sun">{pct}%</p>
      </div>
      <div className="mt-3 h-2 rounded-full bg-char"><div className="h-full rounded-full bg-tc-sun transition-[width] duration-300 ease-out" style={{ width: `${pct}%` }} /></div>
      <ul className="mt-8 grid gap-3 md:grid-cols-2">
        {story.terms.map((t) => {
          const on = known.includes(t.term);
          return (
            <li key={t.term} className={`rounded-[20px] p-5 transition-colors duration-150 ${on ? 'bg-crier' : 'bg-char'}`}>
              <div className="flex items-start justify-between gap-4">
                <span><span className="block font-tight text-xl font-bold">{t.term}</span><span className="text-sm text-bone/70">{t.meaning}</span></span>
                <button type="button" onClick={() => setKnown((k) => on ? k.filter((x) => x !== t.term) : [...k, t.term])} aria-pressed={on} aria-label={`Mark ${t.term} as learned`} className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${on ? 'bg-tc-sun text-ink' : 'border border-line'}`}><CheckIcon className="h-5 w-5" /></button>
              </div>
            </li>);

        })}
      </ul>
    </section>);

}