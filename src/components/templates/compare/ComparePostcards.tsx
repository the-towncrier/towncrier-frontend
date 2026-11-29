import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Two postcards from the same place, years apart. */
export function ComparePostcards({ story }: TemplateProps) {
  const c = story.compare;
  return (
    <section className="w-full bg-crierdeep px-6 py-16 md:px-14 md:py-20">
      <div className="flex flex-wrap justify-center gap-8">
        {[{ s: c.then, r: -3 }, { s: c.now, r: 2 }].map(({ s, r }) =>
        <figure key={s.year} className="w-[360px] bg-white p-3 shadow-[0_24px_40px_rgba(0,0,0,0.35)]" style={{ transform: `rotate(${r}deg)` }}>
            <div className="relative">
              <img src={s.image} alt={s.caption} className="h-[230px] w-full object-cover" />
              <span className="absolute left-3 top-3 font-marker text-2xl text-white [text-shadow:0_2px_6px_rgba(0,0,0,0.6)]">Greetings, {s.year}</span>
            </div>
            <figcaption className="mt-3 font-marker text-base text-crier">{s.caption}</figcaption>
          </figure>
        )}
      </div>
    </section>);

}