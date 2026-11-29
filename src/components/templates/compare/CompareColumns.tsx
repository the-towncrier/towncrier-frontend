import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Two labelled columns: THEN in ink, NOW in blue. */
export function CompareColumns({ story }: TemplateProps) {
  const c = story.compare;
  return (
    <section className="grid w-full md:grid-cols-2">
      {[
      { s: c.then, label: 'Then', cls: 'bg-ink text-bone', accent: 'text-criersoft' },
      { s: c.now, label: 'Now', cls: 'bg-crier text-white', accent: 'text-tc-sun' }].
      map(({ s, label, cls, accent }) =>
      <div key={label} className={`px-6 py-12 md:px-12 ${cls}`}>
          <p className={`font-anton text-7xl uppercase leading-none md:text-9xl ${accent}`}>{label}</p>
          <img src={s.image} alt={s.caption} className="mt-8 h-[260px] w-full rounded-[18px] object-cover" />
          <p className="mt-4 font-mono text-xs opacity-70">{s.year}</p>
          <p className="mt-1 text-lg">{s.caption}</p>
        </div>
      )}
    </section>);

}