import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Quiet and literary: dateline on the left, title flowing right. */
export function HeroDateline({ story }: TemplateProps) {
  return (
    <section className="w-full bg-white px-6 py-20 text-ink md:px-14 md:py-28">
      <div className="grid gap-8 md:grid-cols-12">
        <div className="font-mono text-xs leading-6 text-stone md:col-span-3">
          <p className="text-crier">{story.place.toUpperCase()}</p>
          <p>{story.period}</p>
          <p>{story.readMinutes} minute read</p>
        </div>
        <div className="md:col-span-9">
          <h1 className="font-serif text-5xl leading-[1.02] md:text-7xl">{story.title}</h1>
          <p className="mt-8 max-w-2xl text-xl leading-relaxed text-ink/75"><span className="font-bold text-crier">{story.place} —</span> {story.hook}</p>
        </div>
      </div>
    </section>);

}