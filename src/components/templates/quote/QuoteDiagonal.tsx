import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** The quote on a tilted band across the section. */
export function QuoteDiagonal({ story }: TemplateProps) {
  const q = story.quote;
  return (
    <section className="w-full overflow-hidden bg-ink py-24">
      <div className="mx-[-4%] -rotate-3 bg-crier px-[8%] py-10 text-white">
        <p className="max-w-5xl font-tight text-3xl font-extrabold leading-tight tracking-[-0.04em] md:text-5xl">“{q.text}”</p>
        <p className="mt-3 font-mono text-xs text-tc-sun">{q.by}</p>
      </div>
    </section>);

}