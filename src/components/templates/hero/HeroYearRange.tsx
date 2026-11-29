import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** First and last year of the story set huge with a line between: the span is the hook. */
export function HeroYearRange({ story }: TemplateProps) {
  const first = story.timeline[0]?.year ?? story.year;
  const last = story.timeline[story.timeline.length - 1]?.year ?? story.year;
  return (
    <section className="w-full bg-crier px-6 py-14 text-white md:px-14 md:py-20">
      <div className="flex items-center gap-4 md:gap-8" aria-hidden>
        <p className="font-anton text-6xl leading-none md:text-[140px]">{first}</p>
        <span className="h-1 flex-1 rounded-full bg-criersoft" />
        <p className="font-anton text-6xl leading-none md:text-[140px]">{last}</p>
      </div>
      <div className="mt-12 grid gap-10 md:grid-cols-12">
        <div className="md:col-span-6">
          <p className="font-mono text-xs text-criersoft">{story.kicker} · {story.period}</p>
          <h1 className="mt-4 font-tight text-4xl font-extrabold leading-[1.02] tracking-[-0.05em] md:text-6xl">{story.title}</h1>
          <p className="mt-5 text-lg leading-relaxed text-white/85">{story.hook}</p>
        </div>
        <img src={story.image} alt={story.imageAlt} className="aspect-[16/10] w-full rounded-[24px] object-cover md:col-span-6" />
      </div>
    </section>);

}