import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { ACCENTS } from '../../../utils/storyAccent';

/** The main character gets the stage; the supporting cast sits beside. */
export function PeopleSpotlight({ story }: TemplateProps) {
  const a = ACCENTS[story.accent];
  const [lead, ...rest] = story.people;
  return (
    <section className="grid w-full gap-10 bg-bone px-6 py-16 text-ink md:grid-cols-12 md:px-14 md:py-20">
      <article className="md:col-span-7">
        <img src={lead.image ?? story.image} alt="" className="h-[420px] w-full object-cover" />
        <p className={`mt-6 font-mono text-xs ${a.onLight}`}>{lead.role}</p>
        <h2 className="mt-2 font-tight text-5xl font-extrabold tracking-[-0.05em] md:text-6xl">{lead.name}</h2>
        <p className="mt-3 max-w-lg font-serif text-2xl italic leading-snug">{lead.line}</p>
      </article>
      <div className="md:col-span-5">
        <p className="text-sm font-semibold text-stone">Also in this story</p>
        <ul className="mt-4 divide-y divide-hair border-y border-hair">
          {rest.map((p) =>
          <li key={p.name} className="py-5">
              <p className="font-tight text-xl font-bold tracking-tight">{p.name}</p>
              <p className="text-sm text-stone">{p.role}</p>
              <p className="mt-2 text-sm leading-relaxed">{p.line}</p>
            </li>
          )}
        </ul>
      </div>
    </section>);

}