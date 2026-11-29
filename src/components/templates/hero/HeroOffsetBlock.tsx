import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** The image lifted off a solid blue block set behind it at an offset. */
export function HeroOffsetBlock({ story }: TemplateProps) {
  return (
    <section className="grid w-full items-center gap-14 bg-white px-6 py-16 text-ink md:grid-cols-12 md:px-14 md:py-24">
      <div className="relative md:col-span-6">
        <span className="absolute inset-0 translate-x-5 translate-y-5 rounded-[24px] bg-crier md:translate-x-8 md:translate-y-8" aria-hidden />
        <img src={story.image} alt={story.imageAlt} className="relative aspect-[4/3] w-full rounded-[24px] object-cover" />
      </div>
      <div className="md:col-span-5 md:col-start-8">
        <p className="font-mono text-xs text-crier">{story.kicker}</p>
        <h1 className="mt-4 font-tight text-5xl font-extrabold leading-[1] tracking-[-0.05em] md:text-6xl">{story.title}</h1>
        <p className="mt-6 text-lg leading-relaxed text-ink/75">{story.hook}</p>
      </div>
    </section>);

}