import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Centred, formal, between ornamental rules, like an inscription. */
export function QuoteEngraved({ story }: TemplateProps) {
  const q = story.quote;
  return (
    <section className="w-full bg-canvas px-6 py-20 text-ink md:py-28">
      <div className="mx-auto max-w-3xl text-center">
        <div className="flex items-center gap-4 text-crier" aria-hidden><span className="h-px flex-1 bg-crier" />◆<span className="h-px flex-1 bg-crier" /></div>
        <blockquote className="mt-10 font-serif text-3xl leading-[1.4] md:text-[42px]">{q.text}</blockquote>
        <p className="mt-8 font-mono text-xs uppercase tracking-[0.25em] text-crier">{q.by}</p>
        <p className="mt-1 text-sm text-stone">{q.note}</p>
        <div className="mt-10 flex items-center gap-4 text-crier" aria-hidden><span className="h-px flex-1 bg-crier" />◆<span className="h-px flex-1 bg-crier" /></div>
      </div>
    </section>);

}