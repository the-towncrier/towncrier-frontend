import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Then and now side by side under the title. For places that have changed. */
export function HeroThenNow({ story }: TemplateProps) {
  const { then, now } = story.compare;
  return (
    <section className="w-full bg-crier px-6 py-14 text-white md:px-14 md:py-20">
      <div className="grid gap-6 md:grid-cols-12">
        <h1 className="font-tight text-5xl font-extrabold leading-[1] tracking-[-0.05em] md:col-span-8 md:text-7xl">{story.title}</h1>
        <p className="text-lg leading-relaxed text-white/85 md:col-span-4 md:self-end">{story.hook}</p>
      </div>
      <div className="mt-10 grid gap-3 md:grid-cols-2">
        {[{ l: 'Then', d: then }, { l: 'Now', d: now }].map(({ l, d }) =>
        <figure key={l} className="relative overflow-hidden rounded-[20px]">
            <img src={d.image} alt={d.caption} className="aspect-[4/3] w-full object-cover" />
            <figcaption className="absolute left-4 top-4 rounded-full bg-white px-3 py-1 font-tight text-sm font-bold text-crier">{l} · {d.year}</figcaption>
          </figure>
        )}
      </div>
    </section>);

}