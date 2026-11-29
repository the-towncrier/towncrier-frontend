import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** A parchment scroll between two wooden rods. For legends and decrees. */
export function ProseScroll({ story }: TemplateProps) {
  const rod = <div className="mx-auto h-6 max-w-3xl rounded-full bg-crierdeep shadow-[0_6px_12px_rgba(0,0,0,0.3)]" aria-hidden />;
  return (
    <section className="w-full bg-crierdeep px-6 py-16 md:py-20">
      {rod}
      <article className="mx-auto max-w-[44rem] bg-white px-8 py-10 text-center text-ink md:px-14">
        <p className="font-serif text-3xl italic text-crier">{story.short}</p>
        <div className="mt-6 space-y-4 font-serif text-xl leading-relaxed">{story.body.map((p, i) => <p key={i}>{p}</p>)}</div>
      </article>
      {rod}
    </section>);

}