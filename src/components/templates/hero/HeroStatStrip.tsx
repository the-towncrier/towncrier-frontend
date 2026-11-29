import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Image and title, with three key numbers in a strip along the bottom of the image. */
export function HeroStatStrip({ story }: TemplateProps) {
  return (
    <section className="w-full bg-white text-ink">
      <div className="px-6 py-12 md:px-14 md:py-16">
        <p className="font-mono text-xs text-crier">{story.kicker}</p>
        <h1 className="mt-4 max-w-5xl font-tight text-5xl font-extrabold leading-[1] tracking-[-0.05em] md:text-7xl">{story.title}</h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink/75">{story.hook}</p>
      </div>
      <div className="relative">
        <img src={story.image} alt={story.imageAlt} className="h-[380px] w-full object-cover md:h-[500px]" />
        <dl className="grid grid-cols-3 bg-crier text-white md:absolute md:inset-x-14 md:bottom-0 md:rounded-t-[20px]">
          {story.stats.slice(0, 3).map((s) =>
          <div key={s.label} className="border-r border-white/20 px-4 py-5 last:border-r-0 md:px-8">
              <dt className="font-anton text-3xl md:text-4xl">{s.value}</dt>
              <dd className="mt-1 text-xs text-criersoft md:text-sm">{s.label}</dd>
            </div>
          )}
        </dl>
      </div>
    </section>);

}