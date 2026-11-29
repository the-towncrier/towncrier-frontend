import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** An ornamental double frame with corner diamonds. Formal and ceremonial. */
export function QuoteFrame({ story }: TemplateProps) {
  const q = story.quote;
  const corner = 'absolute h-4 w-4 rotate-45 bg-tc-sun';
  return (
    <section className="w-full bg-crier px-6 py-16 md:py-20">
      <div className="relative mx-auto max-w-3xl border-2 border-tc-sun p-2">
        <span className={`${corner} -left-2 -top-2`} /><span className={`${corner} -right-2 -top-2`} /><span className={`${corner} -bottom-2 -left-2`} /><span className={`${corner} -bottom-2 -right-2`} />
        <div className="border border-tc-sun/60 px-8 py-12 text-center text-white">
          <p className="font-serif text-3xl italic leading-snug md:text-4xl">{q.text}</p>
          <p className="mt-6 font-mono text-xs tracking-[0.2em] text-tc-sun">{q.by.toUpperCase()}</p>
        </div>
      </div>
    </section>);

}