import React, { useMemo, useState } from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Pick a term, then pick its meaning. Learn by matching. */
export function GlossaryMatch({ story }: TemplateProps) {
  const terms = story.terms.slice(0, 4);
  const meanings = useMemo(() => terms.map((t, i) => ({ ...t, order: (i * 3 + 1) % terms.length })).sort((a, b) => a.order - b.order), [terms]);
  const [sel, setSel] = useState<string | null>(null);
  const [done, setDone] = useState<string[]>([]);
  const [miss, setMiss] = useState<string | null>(null);
  const tryMatch = (term: string) => {
    if (!sel) return;
    if (sel === term) {setDone((d) => [...d, term]);setMiss(null);} else setMiss(term);
    setSel(null);
  };
  return (
    <section className="w-full bg-paperwhite px-6 py-16 text-ink md:px-14 md:py-20">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 className="font-anton text-5xl uppercase leading-none text-crier md:text-7xl">{done.length === terms.length ? 'All matched!' : 'Match the words'}</h2>
        <p className="font-mono text-xs text-stone">{done.length}/{terms.length}</p>
      </div>
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <ul className="space-y-3">
          {terms.map((t) =>
          <li key={t.term}>
              <button type="button" disabled={done.includes(t.term)} onClick={() => setSel(t.term)} aria-pressed={sel === t.term} className={`h-[72px] w-full rounded-[18px] px-5 text-left font-tight text-xl font-bold transition-colors duration-150 ${done.includes(t.term) ? 'bg-crier text-white' : sel === t.term ? 'bg-tc-sun' : 'bg-white hover:bg-crierlight'}`}>{t.term}</button>
            </li>
          )}
        </ul>
        <ul className="space-y-3">
          {meanings.map((m) =>
          <li key={m.term}>
              <button type="button" disabled={done.includes(m.term) || !sel} onClick={() => tryMatch(m.term)} className={`min-h-[72px] w-full rounded-[18px] px-5 py-3 text-left text-sm transition-colors duration-150 ${done.includes(m.term) ? 'bg-crierlight text-crier' : miss === m.term ? 'bg-tc-tomato/30' : 'bg-white hover:bg-crierlight disabled:hover:bg-white'}`}>{m.meaning}</button>
            </li>
          )}
        </ul>
      </div>
      <p className="mt-4 text-sm text-stone">{sel ? `Now pick the meaning of “${sel}”.` : 'Pick a word on the left first.'}</p>
    </section>);

}