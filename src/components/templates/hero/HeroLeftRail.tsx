import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** A narrow left rail of labels, the title and image filling the main column. */
export function HeroLeftRail({ story }: TemplateProps) {
  return (
    <section className="grid w-full bg-white text-ink md:grid-cols-[220px_1fr]">
      <aside className="flex flex-row flex-wrap gap-6 bg-crier px-6 py-6 text-white md:flex-col md:justify-between md:py-14">
        <p className="font-mono text-xs text-criersoft">{story.kicker}</p>
        <div className="space-y-4 font-mono text-xs">
          <p><span className="block text-criersoft">Place</span>{story.place}</p>
          <p><span className="block text-criersoft">Period</span>{story.period}</p>
          <p><span className="block text-criersoft">Reading</span>{story.readMinutes} min</p>
        </div>
      </aside>
      <div className="px-6 py-14 md:px-14 md:py-20">
        <h1 className="max-w-4xl font-tight text-5xl font-extrabold leading-[1] tracking-[-0.05em] md:text-7xl">{story.title}</h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink/75">{story.hook}</p>
        <img src={story.image} alt={story.imageAlt} className="mt-10 aspect-[16/7] w-full rounded-[20px] object-cover" />
      </div>
    </section>);

}