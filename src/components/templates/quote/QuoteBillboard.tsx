import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** The quote pasted up on a billboard over the story's image. */
export function QuoteBillboard({ story }: TemplateProps) {
  const q = story.quote;
  return (
    <section className="relative w-full overflow-hidden bg-ink px-6 py-16 md:px-14 md:py-24">
      <img src={(story.gallery[2] ?? story.image)} alt="" className="absolute inset-0 h-full w-full object-cover opacity-50" />
      <div className="relative mx-auto max-w-4xl -rotate-1 border-[10px] border-white bg-crier p-8 text-white shadow-[0_40px_80px_rgba(0,0,0,0.4)] md:p-12">
        <p className="font-anton text-4xl uppercase leading-[1] md:text-6xl">“{q.text}”</p>
        <p className="mt-6 font-mono text-xs text-criersoft">{q.by} · {q.note}</p>
      </div>
    </section>);

}