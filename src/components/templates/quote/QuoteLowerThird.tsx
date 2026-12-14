import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** A documentary frame with the speaker's lower-third caption. */
export function QuoteLowerThird({ story }: TemplateProps) {
  const q = story.quote;
  return (
    <section className="relative flex min-h-[520px] w-full items-end overflow-hidden bg-ink">
      <img src={(story.gallery[1] ?? story.image)} alt="" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-ink/70" />
      <div className="relative w-full px-6 pb-10 md:px-14">
        <p className="max-w-4xl font-serif text-3xl italic leading-snug text-white md:text-5xl">“{q.text}”</p>
        <div className="mt-6 inline-flex">
          <span className="bg-crier px-4 py-2 font-tight font-bold text-white">{q.by}</span>
          <span className="bg-white px-4 py-2 font-mono text-xs leading-6 text-ink">{q.note}</span>
        </div>
      </div>
    </section>);

}