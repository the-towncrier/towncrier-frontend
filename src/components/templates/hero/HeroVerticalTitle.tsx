import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** The short title runs vertically up the edge; image and hook fill the rest. */
export function HeroVerticalTitle({ story }: TemplateProps) {
  return (
    <section className="grid w-full bg-crier text-white md:min-h-[620px] md:grid-cols-[auto_1fr]">
      <div className="flex items-center justify-center px-6 py-8 md:px-10">
        <p aria-hidden className="font-anton text-6xl uppercase leading-none md:text-8xl md:[writing-mode:vertical-rl] md:rotate-180">{story.short}</p>
      </div>
      <div className="grid md:grid-cols-5">
        <img src={story.image} alt={story.imageAlt} className="h-[360px] w-full object-cover md:col-span-3 md:h-full" />
        <div className="flex flex-col justify-end gap-5 p-8 md:col-span-2 md:p-12">
          <p className="font-mono text-xs text-criersoft">{story.place}</p>
          <h1 className="font-tight text-3xl font-extrabold leading-tight tracking-[-0.04em] md:text-4xl">{story.title}</h1>
          <p className="leading-relaxed text-white/85">{story.hook}</p>
        </div>
      </div>
    </section>);

}