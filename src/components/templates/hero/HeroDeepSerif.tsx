import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Deep blue, an elegant serif title and a small inset image. Literary tone. */
export function HeroDeepSerif({ story }: TemplateProps) {
  return (
    <section className="grid w-full items-end gap-10 bg-crierdeep px-6 py-16 text-white md:min-h-[600px] md:grid-cols-12 md:px-14 md:py-20">
      <div className="md:col-span-8">
        <p className="font-mono text-xs text-criersoft">{story.kicker}</p>
        <h1 className="mt-5 font-serif text-5xl italic leading-[1.02] md:text-7xl">{story.title}</h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80">{story.hook}</p>
      </div>
      <figure className="md:col-span-3 md:col-start-10">
        <img src={story.image} alt={story.imageAlt} className="aspect-[3/4] w-full rounded-[12px] object-cover" />
        <figcaption className="mt-3 font-mono text-[11px] text-criersoft">{story.place} · {story.period}</figcaption>
      </figure>
    </section>);

}