import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Cinematic letterbox: wide image between two solid bands carrying the type. */
export function HeroLetterbox({ story }: TemplateProps) {
  return (
    <section className="w-full bg-ink text-white">
      <div className="flex items-center justify-between px-6 py-5 font-mono text-xs text-criersoft md:px-14">
        <span>{story.kicker}</span>
        <span>{story.place} · {story.period}</span>
      </div>
      <img src={story.image} alt={story.imageAlt} className="aspect-[21/9] w-full object-cover" />
      <div className="grid gap-6 px-6 py-10 md:grid-cols-12 md:px-14">
        <h1 className="font-serif text-4xl italic leading-tight md:col-span-7 md:text-6xl">{story.title}</h1>
        <p className="leading-relaxed text-white/80 md:col-span-4 md:col-start-9 md:self-end">{story.hook}</p>
      </div>
    </section>);

}