import React, { useState } from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Tap a word chip; its meaning appears in the panel. */
export function GlossaryChips({ story }: TemplateProps) {
  const [i, setI] = useState(0);
  const t = story.terms[i];
  return (
    <section className="w-full bg-crierlight px-6 py-16 md:px-14 md:py-20">
      <ul className="flex flex-wrap gap-2">
        {story.terms.map((x, k) =>
        <li key={x.term}><button type="button" onClick={() => setI(k)} aria-pressed={k === i} className={`h-11 rounded-full px-5 font-tight font-bold transition-colors duration-150 ${k === i ? 'bg-crier text-white' : 'bg-white text-crier hover:bg-criersoft'}`}>{x.term}</button></li>
        )}
      </ul>
      <div className="mt-6 rounded-[24px] bg-white p-8" aria-live="polite">
        <p className="font-anton text-5xl uppercase text-crier">{t.term}</p>
        <p className="mt-3 max-w-2xl text-xl text-ink">{t.meaning}</p>
      </div>
    </section>);

}