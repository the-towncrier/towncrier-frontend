import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** "You can still see it today", anchored by the present-day image. */
export function LegacyToday({ story }: TemplateProps) {
  return (
    <section className="grid w-full md:grid-cols-2">
      <figure className="relative min-h-[380px]">
        <img src={story.compare.now.image} alt={story.compare.now.caption} className="absolute inset-0 h-full w-full object-cover" />
        <figcaption className="absolute bottom-4 left-4 rounded-full bg-white px-4 py-1.5 font-mono text-xs text-ink">{story.compare.now.caption}</figcaption>
      </figure>
      <div className="bg-crierlight px-6 py-14 text-ink md:px-14">
        <h2 className="font-anton text-6xl uppercase leading-[0.88] md:text-7xl">Still here.</h2>
        <ul className="mt-8 space-y-5">
          {story.legacy.map((l) =>
          <li key={l.title} className="border-t-2 border-ink pt-4">
              <p className="flex items-baseline justify-between gap-4 font-tight text-xl font-bold"><span>{l.title}</span>{l.when && <span className="font-mono text-xs font-normal">{l.when}</span>}</p>
              <p className="mt-1 text-ink/75">{l.body}</p>
            </li>
          )}
        </ul>
      </div>
    </section>);

}