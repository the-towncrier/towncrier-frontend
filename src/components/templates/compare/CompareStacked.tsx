import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Then above, now below, a blue band naming the gap. */
export function CompareStacked({ story }: TemplateProps) {
  const c = story.compare;
  return (
    <section className="w-full bg-white text-ink">
      <figure className="relative h-[320px]">
        <img src={c.then.image} alt={c.then.caption} className="h-full w-full object-cover" />
        <figcaption className="absolute bottom-4 left-6 bg-white px-3 py-1 font-mono text-xs md:left-14">{c.then.year} · {c.then.caption}</figcaption>
      </figure>
      <div className="flex flex-wrap items-center justify-between gap-4 bg-crier px-6 py-6 text-white md:px-14">
        <p className="font-anton text-5xl uppercase leading-none md:text-7xl">{c.then.year} → {c.now.year}</p>
        <p className="max-w-sm text-sm text-criersoft">{c.subject}</p>
      </div>
      <figure className="relative h-[320px]">
        <img src={c.now.image} alt={c.now.caption} className="h-full w-full object-cover" />
        <figcaption className="absolute bottom-4 left-6 bg-white px-3 py-1 font-mono text-xs md:left-14">{c.now.year} · {c.now.caption}</figcaption>
      </figure>
    </section>);

}