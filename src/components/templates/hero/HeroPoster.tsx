import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { ACCENTS } from '../../../utils/storyAccent';

/** Full-bleed photo, oversized title anchored bottom-left. */
export function HeroPoster({ story }: TemplateProps) {
  const a = ACCENTS[story.accent];
  return (
    <section className="relative flex min-h-[640px] w-full items-end overflow-hidden bg-ink text-bone">
      <img src={story.image} alt={story.imageAlt} className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-x-0 bottom-0 h-2/3 bg-ink/70" />
      <div className="relative w-full px-6 pb-12 md:px-14 md:pb-16">
        <p className={`font-mono text-xs md:text-sm ${a.onDark}`}>{story.kicker} · {story.period}</p>
        <h1 className="mt-3 max-w-5xl font-anton text-6xl uppercase leading-[0.88] md:text-[120px]">{story.title}</h1>
        <div className="mt-8 flex flex-wrap items-end justify-between gap-6 border-t border-bone/20 pt-6">
          <p className="max-w-xl font-serif text-xl italic leading-snug text-bone/85 md:text-2xl">{story.hook}</p>
          <p className="font-mono text-xs text-bone/60">{story.place} · {story.readMinutes} min</p>
        </div>
      </div>
    </section>);

}