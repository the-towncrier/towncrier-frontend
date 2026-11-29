import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { TowncrierMark } from '../../brand/TowncrierLogo';

/** A square quote card sized for sharing, centred on the page. */
export function QuoteSquare({ story }: TemplateProps) {
  const q = story.quote;
  return (
    <section className="flex w-full justify-center bg-crierlight px-6 py-16 md:py-20">
      <figure className="flex aspect-square w-full max-w-[460px] flex-col rounded-[28px] bg-crier p-8 text-white shadow-[0_30px_60px_rgba(31,60,136,0.3)]">
        <TowncrierMark className="h-8 w-8 text-tc-sun" />
        <blockquote className="mt-auto font-tight text-3xl font-bold leading-tight tracking-[-0.03em]">“{q.text}”</blockquote>
        <figcaption className="mt-5 flex justify-between font-mono text-xs text-criersoft"><span>{q.by}</span><span>towncrier</span></figcaption>
      </figure>
    </section>);

}