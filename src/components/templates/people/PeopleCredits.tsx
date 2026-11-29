import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** End-credits style cast list, centred on black. Cinematic. */
export function PeopleCredits({ story }: TemplateProps) {
  return (
    <section className="w-full bg-black px-6 py-20 text-center text-bone md:py-28">
      <p className="font-mono text-xs text-bone/50">Starring</p>
      <ul className="mx-auto mt-10 max-w-3xl space-y-8">
        {story.people.map((p) =>
        <li key={p.name} className="grid items-baseline gap-1 md:grid-cols-2 md:gap-8">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-bone/55 md:text-right">{p.role}</span>
            <span className="font-serif text-3xl md:text-left md:text-4xl">{p.name}</span>
          </li>
        )}
      </ul>
      <p className="mt-14 font-mono text-xs text-bone/40">A Towncrier story · {story.place} · {story.period}</p>
    </section>);

}