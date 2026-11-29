import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Full-bleed image with a solid deep-blue band carrying the title. */
export function HeroFullBleedBand({ story }: TemplateProps) {
  return (
    <section className="w-full bg-crierdeep text-white">
      <img src={story.image} alt={story.imageAlt} className="h-[420px] w-full object-cover md:h-[560px]" />
      <div className="grid gap-6 px-6 py-10 md:grid-cols-12 md:px-14 md:py-12">
        <h1 className="font-anton text-5xl uppercase leading-[0.92] md:col-span-8 md:text-7xl">{story.title}</h1>
        <div className="md:col-span-4 md:self-end">
          <p className="text-lg leading-relaxed text-white/85">{story.hook}</p>
          <p className="mt-4 font-mono text-xs text-criersoft">{story.place} · {story.period}</p>
        </div>
      </div>
    </section>);

}