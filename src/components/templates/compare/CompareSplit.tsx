import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Hard 50/50 split with a giant year on each half. */
export function CompareSplit({ story }: TemplateProps) {
  const c = story.compare;
  return (
    <section className="grid w-full md:grid-cols-2">
      {[
      { side: c.then, cls: 'bg-ink text-bone', year: 'text-bone' },
      { side: c.now, cls: 'bg-crier text-white', year: 'text-criersoft' }].
      map(({ side, cls, year }) =>
      <figure key={side.year} className={`relative h-[460px] overflow-hidden md:h-[560px] ${cls}`}>
          <img src={side.image} alt={side.caption} className="absolute inset-0 h-full w-full object-cover opacity-70" />
          <div className="relative flex h-full flex-col justify-between p-8">
            <p className={`font-anton text-8xl leading-none md:text-[140px] ${year}`}>{side.year}</p>
            <figcaption className="max-w-xs bg-black/50 p-3 text-base">{side.caption}</figcaption>
          </div>
        </figure>
      )}
    </section>);

}