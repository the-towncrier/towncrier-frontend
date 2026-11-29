import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Title plus the story's takeaways up front, for readers who want the gist first. */
export function HeroTakeaways({ story }: TemplateProps) {
  return (
    <section className="grid w-full gap-10 bg-white px-6 py-14 text-ink md:grid-cols-12 md:px-14 md:py-20">
      <div className="md:col-span-7">
        <p className="font-mono text-xs text-crier">{story.kicker}</p>
        <h1 className="mt-4 font-tight text-5xl font-extrabold leading-[1] tracking-[-0.05em] md:text-7xl">{story.title}</h1>
        <img src={story.image} alt={story.imageAlt} className="mt-8 aspect-[16/9] w-full rounded-[20px] object-cover" />
      </div>
      <div className="rounded-[24px] bg-crier p-8 text-white md:col-span-5 md:self-end">
        <p className="font-mono text-xs text-criersoft">The short version</p>
        <ul className="mt-5 space-y-4">
          {story.takeaways.map((t) =>
          <li key={t} className="flex gap-3 text-lg leading-snug"><span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-criersoft" aria-hidden />{t}</li>
          )}
        </ul>
      </div>
    </section>);

}