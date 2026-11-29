import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Journalism's five Ws, answered in one row each. */
export function IntroFiveW({ story }: TemplateProps) {
  const rows = [
  ['Who', story.people.map((p) => p.name).slice(0, 2).join(' & ')],
  ['What', story.title],
  ['When', story.period],
  ['Where', story.place],
  ['Why it matters', story.legacy[0]?.body ?? story.summary]];

  return (
    <section className="w-full bg-canvas px-6 py-16 text-ink md:px-14 md:py-20">
      <dl className="divide-y-2 divide-ink border-y-2 border-ink">
        {rows.map(([k, v]) =>
        <div key={k} className="grid items-baseline gap-2 py-5 md:grid-cols-[260px_1fr]">
            <dt className="font-anton text-4xl uppercase text-crier md:text-5xl">{k}</dt>
            <dd className="font-serif text-2xl leading-snug md:text-3xl">{v}</dd>
          </div>
        )}
      </dl>
    </section>);

}