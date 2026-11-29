import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Years in huge type mirror each other above and below the images. */
export function CompareMirror({ story }: TemplateProps) {
  const c = story.compare;
  return (
    <section className="w-full bg-white px-6 py-16 text-ink md:px-14 md:py-20">
      <p className="font-anton text-7xl leading-none text-ink/15 md:text-9xl">{c.then.year}</p>
      <div className="my-4 grid gap-3 md:grid-cols-2">
        <img src={c.then.image} alt={c.then.caption} className="h-[300px] w-full object-cover" />
        <img src={c.now.image} alt={c.now.caption} className="h-[300px] w-full object-cover" />
      </div>
      <p className="text-right font-anton text-7xl leading-none text-crier md:text-9xl">{c.now.year}</p>
      <p className="mt-4 max-w-2xl text-stone">{c.subject}</p>
    </section>);

}