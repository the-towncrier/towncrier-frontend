import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Image on one side, a stack of numbers on the other. */
export function StatsSplitImage({ story }: TemplateProps) {
  return (
    <section className="grid w-full md:grid-cols-2">
      <img src={story.photos[0].src} alt={story.photos[0].caption} className="h-[360px] w-full object-cover md:h-full" />
      <ul className="divide-y divide-white/15 bg-crierdeep px-6 py-6 text-white md:px-12">
        {story.stats.map((s) =>
        <li key={s.label} className="flex items-baseline justify-between gap-6 py-6">
            <span className="text-criersoft">{s.label}</span>
            <span className="font-anton text-5xl">{s.value}</span>
          </li>
        )}
      </ul>
    </section>);

}