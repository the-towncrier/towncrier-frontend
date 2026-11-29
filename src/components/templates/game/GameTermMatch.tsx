import React, { useMemo, useState } from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Tap a word, then its meaning. Matched pairs lock in blue. */
export function GameTermMatch({ story }: TemplateProps) {
  const terms = story.terms.slice(0, 4);
  const meanings = useMemo(() => terms.map((_, i) => i).sort((a, b) => (a * 3 + 1) % terms.length - (b * 3 + 1) % terms.length), [terms]);
  const [term, setTerm] = useState<number | null>(null);
  const [done, setDone] = useState<number[]>([]);
  const [miss, setMiss] = useState<number | null>(null);
  const tryMeaning = (k: number) => {
    if (term === null) return;
    if (k === term) {setDone((d) => [...d, k]);setTerm(null);} else {setMiss(k);setTimeout(() => setMiss(null), 400);}
  };
  return (
    <section className="w-full bg-crierlight px-6 py-16 md:px-14 md:py-20">
      <h2 className="font-anton text-5xl uppercase text-crier">Match the words</h2>
      <p className="mt-1 text-stone">{done.length === terms.length ? 'All matched. Nicely done.' : 'Pick a word, then its meaning.'}</p>
      <div className="mt-8 grid gap-6 md:grid-cols-[2fr_3fr]">
        <ul className="space-y-2">
          {terms.map((t, i) =>
          <li key={t.term}><button type="button" disabled={done.includes(i)} onClick={() => setTerm(i)} aria-pressed={term === i} className={`w-full rounded-[16px] px-5 py-4 text-left font-tight text-lg font-bold transition-colors duration-150 ${done.includes(i) ? 'bg-crier text-white' : term === i ? 'bg-tc-sun text-ink' : 'bg-white text-ink hover:bg-criersoft'}`}>{t.term}</button></li>
          )}
        </ul>
        <ul className="space-y-2">
          {meanings.map((k) =>
          <li key={k}><button type="button" disabled={done.includes(k)} onClick={() => tryMeaning(k)} className={`w-full rounded-[16px] px-5 py-4 text-left transition-colors duration-150 ${done.includes(k) ? 'bg-crier text-white' : miss === k ? 'bg-tc-tomato text-ink' : 'bg-white text-ink hover:bg-criersoft'}`}>{terms[k].meaning}</button></li>
          )}
        </ul>
      </div>
    </section>);

}