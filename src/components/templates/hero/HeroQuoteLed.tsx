import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Opens on the strongest line from the record; the title follows small. */
export function HeroQuoteLed({ story }: TemplateProps) {
  return (
    <section className="relative flex min-h-[640px] w-full flex-col justify-end overflow-hidden bg-ink px-6 py-14 text-bone md:px-14">
      <img src={story.image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-30" />
      <div className="relative">
        <p className="font-anton text-[120px] leading-[0.5] text-criersoft" aria-hidden>“</p>
        <blockquote className="max-w-5xl font-serif text-4xl leading-[1.12] md:text-6xl">{story.quote.text}</blockquote>
        <p className="mt-4 font-mono text-xs text-bone/60">— {story.quote.by}, {story.quote.note}</p>
        <div className="mt-10 flex flex-wrap items-end justify-between gap-4 border-t border-bone/20 pt-6">
          <h1 className="font-tight text-3xl font-extrabold tracking-[-0.04em] md:text-4xl">{story.title}</h1>
          <p className="font-mono text-xs text-criersoft">{story.readMinutes} min</p>
        </div>
      </div>
    </section>);

}