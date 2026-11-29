import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** The present, full size, with the past inset in a corner frame. */
export function CompareInset({ story }: TemplateProps) {
  const c = story.compare;
  return (
    <section className="relative w-full overflow-hidden">
      <img src={c.now.image} alt={c.now.caption} className="h-[560px] w-full object-cover" />
      <figure className="absolute bottom-6 right-6 w-[46%] max-w-[340px] bg-white p-3 shadow-[0_24px_48px_rgba(0,0,0,0.35)]">
        <img src={c.then.image} alt={c.then.caption} className="h-[180px] w-full object-cover md:h-[220px]" />
        <figcaption className="mt-2 text-xs text-ink"><span className="font-mono text-crier">{c.then.year}</span> · {c.then.caption}</figcaption>
      </figure>
      <p className="absolute left-6 top-6 bg-crier px-4 py-2 font-anton text-3xl uppercase text-white md:text-5xl">{c.now.year}</p>
    </section>);

}