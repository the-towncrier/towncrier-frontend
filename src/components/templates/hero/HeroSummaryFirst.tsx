import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** The summary leads in large serif; the title is a quiet label above it. */
export function HeroSummaryFirst({ story }: TemplateProps) {
  return (
    <section className="grid w-full gap-10 bg-crierlight px-6 py-16 text-ink md:grid-cols-12 md:px-14 md:py-24">
      <div className="md:col-span-8">
        <h1 className="font-tight text-lg font-bold text-crier">{story.title}</h1>
        <p className="mt-6 font-serif text-3xl leading-snug md:text-5xl">{story.summary}</p>
        <p className="mt-8 font-mono text-xs text-stone">{story.place} · {story.period} · {story.readMinutes} min</p>
      </div>
      <img src={story.image} alt={story.imageAlt} className="aspect-[3/4] w-full rounded-[24px] object-cover md:col-span-4" />
    </section>);

}