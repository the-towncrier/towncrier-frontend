import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** White half with the title, blue half with the image inset; the hook bridges both. */
export function HeroHalfAndHalf({ story }: TemplateProps) {
  return (
    <section className="grid w-full md:min-h-[600px] md:grid-cols-2">
      <div className="flex flex-col justify-between gap-10 bg-white px-6 py-14 text-ink md:px-14">
        <p className="font-mono text-xs text-crier">{story.kicker} · {story.year}</p>
        <h1 className="font-tight text-5xl font-extrabold leading-[1] tracking-[-0.05em] md:text-7xl">{story.title}</h1>
        <p className="max-w-md text-lg leading-relaxed text-ink/75">{story.hook}</p>
      </div>
      <div className="flex items-center justify-center bg-crier p-8 md:p-14">
        <img src={story.image} alt={story.imageAlt} className="aspect-[4/5] w-full max-w-sm rounded-[20px] object-cover" />
      </div>
    </section>);

}