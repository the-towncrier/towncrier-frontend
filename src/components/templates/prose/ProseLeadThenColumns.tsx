import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** A large opening paragraph, the rest in two quieter columns. */
export function ProseLeadThenColumns({ story }: TemplateProps) {
  const [lead, ...rest] = story.body;
  return (
    <section className="w-full bg-paperwhite px-6 py-16 text-ink md:px-14 md:py-20">
      <p className="max-w-4xl font-tight text-3xl font-semibold leading-snug tracking-[-0.03em] md:text-4xl">{lead}</p>
      <div className="mt-10 gap-10 border-t border-ink pt-6 text-base leading-[1.75] text-ink/85 md:columns-2">
        {rest.map((p, i) => <p key={i} className="mb-4 break-inside-avoid">{p}</p>)}
      </div>
    </section>);

}