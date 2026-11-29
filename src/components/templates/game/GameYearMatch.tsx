import React, { useMemo, useState } from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Pick an event, then the year it happened. Matched pairs turn blue. */
export function GameYearMatch({ story }: TemplateProps) {
  const events = story.timeline.slice(0, 5);
  const years = useMemo(() => events.map((_, i) => i).sort((a, b) => (a * 3 + 2) % events.length - (b * 3 + 2) % events.length), [events]);
  const [sel, setSel] = useState<number | null>(null);
  const [done, setDone] = useState<number[]>([]);
  const [miss, setMiss] = useState<number | null>(null);
  const tryYear = (k: number) => {
    if (sel === null) return;
    if (k === sel) {setDone((d) => [...d, k]);setSel(null);} else {setMiss(k);window.setTimeout(() => setMiss(null), 400);}
  };
  const all = done.length === events.length;
  return (
    <section className="w-full bg-white px-6 py-16 text-ink md:px-14 md:py-20">
      <h2 className="font-anton text-5xl uppercase text-crier">Match the year</h2>
      <p className="mt-1 text-stone" aria-live="polite">{all ? 'Every event matched.' : 'Pick an event, then its year.'}</p>
      <div className="mt-8 grid gap-6 md:grid-cols-[3fr_2fr]">
        <ul className="space-y-2">
          {events.map((e, i) =>
          <li key={e.year + e.title}><button type="button" disabled={done.includes(i)} onClick={() => setSel(i)} aria-pressed={sel === i} className={`w-full rounded-[16px] px-5 py-4 text-left font-tight text-lg font-bold transition-colors duration-150 ${done.includes(i) ? 'bg-crier text-white' : sel === i ? 'bg-criersoft text-ink' : 'bg-crierlight text-ink hover:bg-criersoft'}`}>{e.title}</button></li>
          )}
        </ul>
        <ul className="grid grid-cols-2 content-start gap-2">
          {years.map((k) =>
          <li key={k}><button type="button" disabled={done.includes(k)} onClick={() => tryYear(k)} className={`h-16 w-full rounded-[16px] font-anton text-2xl transition-colors duration-150 ${done.includes(k) ? 'bg-crier text-white' : miss === k ? 'bg-tc-tomato text-ink' : 'bg-canvas text-ink hover:bg-criersoft'}`}>{events[k].year}</button></li>
          )}
        </ul>
      </div>
      {all && <button type="button" onClick={() => setDone([])} className="mt-6 h-12 rounded-full bg-crier px-6 font-tight font-bold text-white">Play again</button>}
    </section>);

}