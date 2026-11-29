import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** The quote repeated, fading, like an echo across time. */
export function QuoteEcho({ story }: TemplateProps) {
  const q = story.quote;
  return (
    <section className="w-full overflow-hidden bg-crierdeep px-6 py-16 md:px-14 md:py-20">
      {[1, 0.45, 0.2, 0.08].map((o, i) =>
      <p key={i} className="font-tight text-3xl font-extrabold leading-tight tracking-[-0.04em] text-white md:text-5xl" style={{ opacity: o, marginLeft: `${i * 4}%` }} aria-hidden={i > 0}>“{q.text}”</p>
      )}
      <p className="mt-8 font-mono text-xs text-criersoft">{q.by}</p>
    </section>);

}