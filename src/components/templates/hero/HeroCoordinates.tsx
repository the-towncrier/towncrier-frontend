import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Coordinates and crosshairs over the image. Place-first stories. */
export function HeroCoordinates({ story }: TemplateProps) {
  return (
    <section className="relative min-h-[620px] w-full overflow-hidden bg-ink text-white">
      <img src={story.image} alt={story.imageAlt} className="absolute inset-0 h-full w-full object-cover opacity-60" />
      <span className="absolute inset-y-0 left-1/2 w-px bg-white/40" aria-hidden />
      <span className="absolute inset-x-0 top-1/2 h-px bg-white/40" aria-hidden />
      <span className="absolute left-1/2 top-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-tc-sun" aria-hidden />
      <div className="relative flex min-h-[620px] flex-col justify-between p-6 md:p-12">
        <p className="font-mono text-sm text-tc-sun">{story.coords}</p>
        <div>
          <p className="font-mono text-xs text-criersoft">{story.place} · {story.period}</p>
          <h1 className="mt-2 max-w-4xl font-anton text-6xl uppercase leading-[0.88] md:text-8xl">{story.title}</h1>
        </div>
      </div>
    </section>);

}