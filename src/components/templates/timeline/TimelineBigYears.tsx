import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { ACCENTS } from '../../../utils/storyAccent';

/** Each year as a huge row. Hover a row to fill it with the accent. */
export function TimelineBigYears({ story }: TemplateProps) {
  const a = ACCENTS[story.accent];
  return (
    <section className="w-full bg-ink py-16 text-bone md:py-20">
      <ol className="border-t border-line">
        {story.timeline.map((e) =>
        <li key={e.year + e.title} className={`group grid items-baseline gap-2 border-b border-line px-6 py-6 transition-colors duration-200 md:grid-cols-12 md:px-14 ${a.hover}`}>
            <span className="font-anton text-6xl leading-none md:col-span-5 md:text-8xl">{e.year}</span>
            <span className="font-tight text-2xl font-bold tracking-tight md:col-span-3">{e.title}</span>
            <span className="text-base leading-relaxed opacity-70 md:col-span-4">{e.body}</span>
          </li>
        )}
      </ol>
    </section>);

}