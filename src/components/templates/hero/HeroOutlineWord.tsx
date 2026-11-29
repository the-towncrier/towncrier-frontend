import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** The short name as huge outlined letters behind a solid title and image. */
export function HeroOutlineWord({ story }: TemplateProps) {
  return (
    <section className="relative w-full overflow-hidden bg-crierdeep px-6 py-16 text-white md:px-14 md:py-24">
      <p aria-hidden className="pointer-events-none absolute -left-4 top-6 whitespace-nowrap font-anton text-[30vw] uppercase leading-none text-transparent md:text-[20vw]" style={{ WebkitTextStroke: '2px rgba(201,214,245,0.35)' }}>
        {story.short}
      </p>
      <div className="relative grid gap-10 md:grid-cols-12 md:items-end">
        <div className="md:col-span-6">
          <p className="font-mono text-xs text-criersoft">{story.kicker}</p>
          <h1 className="mt-4 font-tight text-5xl font-extrabold leading-[1] tracking-[-0.05em] md:text-7xl">{story.title}</h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/85">{story.hook}</p>
        </div>
        <img src={story.image} alt={story.imageAlt} className="aspect-[4/3] w-full rounded-[24px] object-cover md:col-span-6" />
      </div>
    </section>);

}