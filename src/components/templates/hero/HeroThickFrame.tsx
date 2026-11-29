import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** A thick blue frame around the full image; the title sits inside the bottom border. */
export function HeroThickFrame({ story }: TemplateProps) {
  return (
    <section className="w-full bg-crier p-4 text-white md:p-8">
      <img src={story.image} alt={story.imageAlt} className="h-[380px] w-full rounded-[16px] object-cover md:h-[540px]" />
      <div className="grid gap-4 px-2 pb-2 pt-8 md:grid-cols-12 md:px-4">
        <h1 className="font-anton text-5xl uppercase leading-[0.92] md:col-span-8 md:text-7xl">{story.title}</h1>
        <div className="md:col-span-4 md:self-end">
          <p className="leading-relaxed text-white/85">{story.hook}</p>
          <p className="mt-3 font-mono text-xs text-criersoft">{story.place} · {story.period}</p>
        </div>
      </div>
    </section>);

}