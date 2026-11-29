import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** The quote in marker on cream paper, underlined by hand. */
export function QuoteHandwritten({ story }: TemplateProps) {
  const q = story.quote;
  return (
    <section className="w-full bg-canvas px-6 py-20 text-center">
      <p className="mx-auto max-w-4xl font-marker text-4xl leading-snug text-ink md:text-5xl">{q.text}</p>
      <svg viewBox="0 0 300 20" className="mx-auto mt-4 h-5 w-64 text-crier" aria-hidden><path d="M2 14 C 60 2, 120 18, 180 8 S 270 6, 298 12" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" /></svg>
      <p className="mt-3 font-marker text-xl text-crier">— {q.by}</p>
    </section>);

}