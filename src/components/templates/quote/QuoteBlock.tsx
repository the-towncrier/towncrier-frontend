import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** A solid wall of Anton type, the speaker in yellow. */
export function QuoteBlock({ story }: TemplateProps) {
  const q = story.quote;
  return (
    <section className="w-full bg-crier px-6 py-16 text-white md:px-14 md:py-20">
      <p className="font-anton text-5xl uppercase leading-[0.95] md:text-7xl">{q.text}</p>
      <div className="mt-10 flex flex-wrap items-baseline gap-4 border-t-2 border-white/30 pt-5">
        <p className="font-anton text-3xl uppercase text-tc-sun md:text-4xl">{q.by}</p>
        <p className="font-mono text-xs text-criersoft">{q.note}</p>
      </div>
    </section>);

}