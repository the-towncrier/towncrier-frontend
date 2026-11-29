import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** A person's line set over the image, split-screen. */
export function ImageQuoteOver({ story }: TemplateProps) {
  const p = story.photos[0];
  const person = story.people[0];
  return (
    <section className="grid w-full md:grid-cols-2">
      <img src={p.src} alt={p.caption} className="h-[420px] w-full object-cover md:h-full" />
      <div className="flex flex-col justify-center bg-crier p-8 text-white md:p-14">
        <p className="font-serif text-4xl italic leading-tight md:text-5xl">“{person?.line ?? story.quote.text}”</p>
        <p className="mt-4 font-mono text-xs text-criersoft">{person?.name ?? story.quote.by}</p>
        <p className="mt-10 border-t border-white/20 pt-3 text-sm text-white/70">{p.caption}</p>
      </div>
    </section>);

}