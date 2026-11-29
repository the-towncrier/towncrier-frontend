import React, { useState } from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { Gangan } from '../../mascot/Gangan';

/** "Gangan, what does that mean?" Pick a word, Gangan explains. */
export function GlossaryGangan({ story }: TemplateProps) {
  const [i, setI] = useState(0);
  const t = story.terms[i];
  return (
    <section className="w-full bg-crierlight px-6 py-16 text-ink md:px-14 md:py-20">
      <h2 className="font-anton text-5xl uppercase leading-none md:text-7xl">Gangan, what does that mean?</h2>
      <div className="mt-10 grid items-center gap-8 md:grid-cols-[1fr_auto_1.3fr]">
        <ul className="flex flex-wrap gap-2 md:flex-col md:items-start">
          {story.terms.map((x, k) =>
          <li key={x.term}>
              <button type="button" onClick={() => setI(k)} aria-pressed={k === i} className={`rounded-full px-5 py-2.5 font-tight font-bold transition-colors duration-150 ${k === i ? 'bg-crier text-white' : 'bg-white/70 hover:bg-white'}`}>{x.term}?</button>
            </li>
          )}
        </ul>
        <Gangan mood="happy" talking size={160} trackCursor={false} label="" />
        <div className="rounded-[28px] bg-white p-6 md:p-8" aria-live="polite">
          <p className="font-marker text-2xl text-crier">{t.term}:</p>
          <p className="mt-2 font-tight text-2xl font-bold leading-snug">{t.meaning}</p>
        </div>
      </div>
    </section>);

}