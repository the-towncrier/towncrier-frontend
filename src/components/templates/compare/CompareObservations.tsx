import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Side-by-side images with a "what changed / what stayed" list. */
export function CompareObservations({ story }: TemplateProps) {
  const c = story.compare;
  const changed = story.legacy.slice(0, 2).map((l) => l.title);
  const stayed = [story.place, ...story.terms.slice(0, 1).map((t) => t.term)];
  return (
    <section className="w-full bg-white px-6 py-16 text-ink md:px-14 md:py-20">
      <div className="grid grid-cols-2 gap-3">
        {[c.then, c.now].map((s) => <figure key={s.year}><img src={s.image} alt={s.caption} className="h-[280px] w-full rounded-[20px] object-cover" /><figcaption className="mt-2 font-anton text-3xl text-crier">{s.year}</figcaption></figure>)}
      </div>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <div className="rounded-[22px] bg-crier p-6 text-white"><p className="font-mono text-xs text-tc-sun">What changed</p><ul className="mt-3 space-y-2">{changed.map((t) => <li key={t} className="font-tight text-lg font-bold">→ {t}</li>)}</ul></div>
        <div className="rounded-[22px] bg-crierlight p-6"><p className="font-mono text-xs text-crier">What stayed</p><ul className="mt-3 space-y-2">{stayed.map((t) => <li key={t} className="font-tight text-lg font-bold">= {t}</li>)}</ul></div>
      </div>
    </section>);

}