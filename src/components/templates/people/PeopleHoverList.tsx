import React, { useState } from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { PersonAvatar } from '../kit/PersonAvatar';

/** Huge names in a list; hover or focus one to bring up their card. */
export function PeopleHoverList({ story }: TemplateProps) {
  const [i, setI] = useState(0);
  const p = story.people[i];
  return (
    <section className="grid w-full gap-10 bg-white px-6 py-16 text-ink md:grid-cols-12 md:px-14 md:py-20">
      <ul className="md:col-span-8">
        {story.people.map((x, k) =>
        <li key={x.name}>
            <button type="button" onMouseEnter={() => setI(k)} onFocus={() => setI(k)} onClick={() => setI(k)} className={`block w-full border-b border-hair py-3 text-left font-anton text-5xl uppercase leading-none transition-colors duration-150 md:text-7xl ${k === i ? 'text-crier' : 'text-ink/15 hover:text-ink/40'}`}>{x.name}</button>
          </li>
        )}
      </ul>
      <div className="self-center rounded-[28px] bg-crierlight p-6 md:col-span-4" aria-live="polite">
        <PersonAvatar person={p} className="h-24 w-24 text-3xl" />
        <p className="mt-4 font-mono text-xs text-crier">{p.role}</p>
        <p className="mt-1 font-tight text-2xl font-bold">{p.name}</p>
        <p className="mt-2 text-stone">{p.line}</p>
      </div>
    </section>);

}