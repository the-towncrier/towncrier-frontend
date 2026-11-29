import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Title on top, the story's years laid out as a strip along the bottom edge. */
export function HeroTimelineStrip({ story }: TemplateProps) {
  return (
    <section className="flex w-full flex-col justify-between bg-white text-ink md:min-h-[600px]">
      <div className="grid gap-8 px-6 py-14 md:grid-cols-12 md:px-14 md:py-20">
        <div className="md:col-span-7">
          <p className="font-mono text-xs text-crier">{story.kicker}</p>
          <h1 className="mt-4 font-tight text-5xl font-extrabold leading-[1] tracking-[-0.05em] md:text-7xl">{story.title}</h1>
        </div>
        <div className="md:col-span-4 md:col-start-9 md:self-end">
          <img src={story.image} alt={story.imageAlt} className="aspect-[4/3] w-full rounded-[20px] object-cover" />
          <p className="mt-4 leading-relaxed text-ink/75">{story.hook}</p>
        </div>
      </div>
      <ol className="flex overflow-x-auto bg-crier text-white">
        {story.timeline.map((e) =>
        <li key={e.year + e.title} className="min-w-[180px] flex-1 border-r border-white/20 px-6 py-5 last:border-r-0">
            <p className="font-anton text-2xl">{e.year}</p>
            <p className="mt-1 text-sm leading-snug text-white/80">{e.title}</p>
          </li>
        )}
      </ol>
    </section>);

}