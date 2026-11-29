import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { ACCENTS } from '../../../utils/storyAccent';

/** A ruled grid read left to right. The last cell is the turning point. */
export function TimelineGrid({ story }: TemplateProps) {
  const a = ACCENTS[story.accent];
  const last = story.timeline.length - 1;
  return (
    <section className="w-full bg-bone px-6 py-16 text-ink md:px-14 md:py-20">
      <h2 className="font-tight text-4xl font-extrabold tracking-[-0.05em] md:text-5xl">The sequence</h2>
      <ol className="mt-10 grid border-l border-t border-ink sm:grid-cols-2 lg:grid-cols-3">
        {story.timeline.map((e, i) =>
        <li key={e.year + e.title} className={`flex min-h-[200px] flex-col border-b border-r border-ink p-6 ${i === last ? `${a.bg} ${a.on}` : ''}`}>
            <span className="font-mono text-xs opacity-60">{String(i + 1).padStart(2, '0')}</span>
            <p className="mt-4 font-anton text-4xl leading-none">{e.year}</p>
            <p className="mt-auto pt-6 font-tight text-lg font-bold tracking-tight">{e.title}</p>
            <p className="mt-1 text-sm leading-relaxed opacity-70">{e.body}</p>
          </li>
        )}
        <li className="hidden min-h-[200px] items-end border-b border-r border-ink p-6 font-serif text-2xl italic lg:flex">…and the story goes on.</li>
      </ol>
    </section>);

}