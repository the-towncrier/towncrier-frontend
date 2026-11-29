import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** The quote on a protest placard on a stick. Movements and rallies. */
export function QuotePlacard({ story }: TemplateProps) {
  const q = story.quote;
  return (
    <section className="flex w-full flex-col items-center bg-crier px-6 pt-16">
      <div className="w-full max-w-2xl -rotate-2 border-4 border-ink bg-white p-8 text-center shadow-[12px_12px_0_#0f131c]">
        <p className="font-anton text-4xl uppercase leading-[1.05] text-ink md:text-6xl">{q.text}</p>
      </div>
      <span className="h-40 w-5 -rotate-2 bg-crierdeep" aria-hidden />
      <p className="w-full bg-crierdeep py-4 text-center font-mono text-xs text-criersoft">{q.by} · {q.note}</p>
    </section>);

}