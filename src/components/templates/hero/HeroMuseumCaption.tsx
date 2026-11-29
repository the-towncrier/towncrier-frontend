import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Full image with a museum-style label card pinned to the corner. */
export function HeroMuseumCaption({ story }: TemplateProps) {
  return (
    <section className="relative w-full bg-canvas md:min-h-[640px]">
      <img src={story.image} alt={story.imageAlt} className="h-[420px] w-full object-cover md:absolute md:inset-0 md:h-full" />
      <div className="relative mx-4 -mt-16 max-w-md bg-white p-7 text-ink shadow-[0_20px_50px_rgba(15,19,28,0.18)] md:absolute md:bottom-10 md:right-10 md:mx-0 md:mt-0">
        <p className="font-mono text-[11px] text-stone">{story.place}, {story.period}</p>
        <h1 className="mt-3 font-tight text-3xl font-extrabold leading-tight tracking-[-0.04em]">{story.title}</h1>
        <p className="mt-3 leading-relaxed text-ink/75">{story.hook}</p>
        <p className="mt-4 border-t border-hair pt-3 text-sm italic text-stone">{story.imageAlt}</p>
      </div>
    </section>);

}