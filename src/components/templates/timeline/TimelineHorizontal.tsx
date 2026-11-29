import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { ACCENTS } from '../../../utils/storyAccent';

/** One line across the page, dots on it, text hanging below. */
export function TimelineHorizontal({ story }: TemplateProps) {
  const a = ACCENTS[story.accent];
  return (
    <section className="w-full overflow-x-auto bg-bone px-6 py-16 text-ink md:px-14 md:py-20">
      <h2 className="font-tight text-4xl font-extrabold tracking-[-0.05em] md:text-5xl">How it unfolded</h2>
      <ol className="relative mt-12 grid min-w-[760px] grid-cols-5 gap-6">
        <span className="absolute left-0 right-0 top-[9px] h-[2px] bg-ink" aria-hidden />
        {story.timeline.map((e) =>
        <li key={e.year + e.title} className="relative">
            <span className={`block h-5 w-5 rounded-full border-[3px] border-ink ${a.bg}`} />
            <p className={`mt-5 font-anton text-3xl leading-none ${a.onLight}`}>{e.year}</p>
            <p className="mt-2 font-tight text-lg font-bold tracking-tight">{e.title}</p>
            <p className="mt-1 text-sm leading-relaxed text-stone">{e.body}</p>
          </li>
        )}
      </ol>
    </section>);

}