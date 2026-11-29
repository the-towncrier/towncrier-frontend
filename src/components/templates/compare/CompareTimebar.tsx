import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Then and now hang from either end of a long bar; the gap is the story. */
export function CompareTimebar({ story }: TemplateProps) {
  const c = story.compare;
  return (
    <section className="w-full bg-ink px-6 py-16 text-bone md:px-14 md:py-20">
      <div className="grid gap-6 md:grid-cols-2">
        <img src={c.then.image} alt={c.then.caption} className="h-[280px] w-full rounded-[20px] object-cover" />
        <img src={c.now.image} alt={c.now.caption} className="h-[280px] w-full rounded-[20px] object-cover" />
      </div>
      <div className="relative mt-8 flex items-center justify-between">
        <span className="absolute inset-x-6 top-1/2 h-1 -translate-y-1/2 bg-crier" aria-hidden />
        <span className="relative rounded-full bg-crier px-5 py-2 font-anton text-2xl">{c.then.year}</span>
        <span className="relative hidden rounded-full bg-ink px-4 font-mono text-xs text-criersoft md:block">{story.timeline.length} events in between</span>
        <span className="relative rounded-full bg-tc-sun px-5 py-2 font-anton text-2xl text-ink">{c.now.year}</span>
      </div>
      <p className="mt-6 text-center text-bone/70">{c.subject}</p>
    </section>);

}