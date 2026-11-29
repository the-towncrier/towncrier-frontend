import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** The photo washed in brand blue, white type set over it. */
export function HeroBlueWash({ story }: TemplateProps) {
  return (
    <section className="relative flex w-full items-end overflow-hidden bg-crier px-6 py-14 text-white md:min-h-[620px] md:px-14">
      <img src={story.image} alt={story.imageAlt} className="absolute inset-0 h-full w-full object-cover opacity-90 mix-blend-multiply grayscale" />
      <div className="relative max-w-3xl pt-48 md:pt-0">
        <p className="font-mono text-xs text-criersoft">{story.kicker} · {story.year}</p>
        <h1 className="mt-4 font-anton text-6xl uppercase leading-[0.9] md:text-8xl">{story.title}</h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/90">{story.hook}</p>
      </div>
    </section>);

}