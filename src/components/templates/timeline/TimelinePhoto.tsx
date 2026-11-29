import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Each event paired with a picture, in a horizontal scroll. */
export function TimelinePhoto({ story }: TemplateProps) {
  return (
    <section className="w-full bg-crier py-16 text-white md:py-20">
      <h2 className="px-6 font-anton text-6xl uppercase leading-none md:px-14 md:text-8xl">Year by year</h2>
      <ol className="mt-10 flex gap-5 overflow-x-auto px-6 pb-4 md:px-14">
        {story.timeline.map((e, i) =>
        <li key={e.year + e.title} className="w-[280px] shrink-0">
            <img src={story.photos[i % story.photos.length].src} alt="" className="h-[200px] w-full rounded-[18px] object-cover" />
            <p className="mt-4 font-anton text-4xl text-tc-sun">{e.year}</p>
            <p className="font-tight text-lg font-bold">{e.title}</p>
            <p className="mt-1 text-sm text-white/75">{e.body}</p>
          </li>
        )}
      </ol>
    </section>);

}