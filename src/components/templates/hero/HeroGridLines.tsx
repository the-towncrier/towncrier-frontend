import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** An editorial layout with its column grid drawn faintly in the background. */
export function HeroGridLines({ story }: TemplateProps) {
  return (
    <section className="relative w-full bg-white px-6 py-14 text-ink md:px-14 md:py-20">
      <div className="pointer-events-none absolute inset-0 hidden grid-cols-12 gap-6 px-14 md:grid" aria-hidden>
        {Array.from({ length: 12 }).map((_, i) => <span key={i} className="border-x border-crierlight" />)}
      </div>
      <div className="relative grid gap-6 md:grid-cols-12">
        <p className="font-mono text-xs text-crier md:col-span-12">{story.kicker}</p>
        <h1 className="font-tight text-5xl font-extrabold leading-[1] tracking-[-0.05em] md:col-span-9 md:text-8xl">{story.title}</h1>
        <img src={story.image} alt={story.imageAlt} className="mt-6 aspect-[4/3] w-full rounded-[4px] object-cover md:col-span-5 md:col-start-2" />
        <div className="md:col-span-4 md:col-start-8 md:self-end">
          <p className="text-lg leading-relaxed text-ink/75">{story.hook}</p>
          <p className="mt-4 font-mono text-xs text-stone">{story.place} · {story.period}</p>
        </div>
      </div>
    </section>);

}