import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Three tall panels, title across the middle. */
export function HeroTriptych({ story }: TemplateProps) {
  const imgs = [story.gallery[0] ?? story.image, story.image, story.gallery[1] ?? story.image];
  return (
    <section className="relative w-full bg-crierdeep">
      <div className="grid h-[600px] grid-cols-3 gap-1">
        {imgs.map((src, i) => <img key={i} src={src} alt={i === 1 ? story.imageAlt : ''} className="h-full w-full object-cover" />)}
      </div>
      <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 bg-crier/95 px-6 py-8 text-center text-white md:py-10">
        <p className="font-mono text-xs text-criersoft">{story.kicker}</p>
        <h1 className="mx-auto mt-2 max-w-5xl font-anton text-5xl uppercase leading-[0.9] md:text-7xl">{story.title}</h1>
      </div>
    </section>);

}