import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { ACCENTS } from '../../../utils/storyAccent';
import { portraitOr } from '../../../utils/placeholderImage';

/** Prints scattered on a table, each with a handwritten caption. */
export function PeoplePrints({ story }: TemplateProps) {
  const a = ACCENTS[story.accent];
  const tilt = [-4, 3, -2, 5];
  return (
    <section className="w-full bg-canvas px-6 py-16 text-ink md:px-14 md:py-24">
      <p className="font-marker text-3xl">the cast →</p>
      <ul className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        {story.people.map((p, i) =>
        <li key={p.name} className="bg-white p-3 pb-6 shadow-[0_16px_36px_rgba(15,19,28,0.14)]" style={{ transform: `rotate(${tilt[i % tilt.length]}deg)` }}>
            {p.image ?
          <img src={p.image} alt="" className="bw h-[220px] w-full object-cover" /> :

          <img src={portraitOr(p.image)} alt={p.name} className={`h-[220px] w-full object-cover ${i % 2 ? 'bg-ink' : a.bg}`} />
          }
            <p className="mt-4 font-marker text-xl leading-tight">{p.name}</p>
            <p className="mt-1 text-xs text-stone">{p.role}</p>
          </li>
        )}
      </ul>
    </section>);

}