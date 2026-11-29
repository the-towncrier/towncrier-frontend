import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { ACCENTS } from '../../../utils/storyAccent';

/** Classic vertical rail, sticky heading on the left. */
export function TimelineRail({ story }: TemplateProps) {
  const a = ACCENTS[story.accent];
  return (
    <section className="grid w-full gap-10 bg-white px-6 py-16 text-ink md:grid-cols-12 md:px-14 md:py-20">
      <div className="md:col-span-4">
        <p className={`font-mono text-xs ${a.onLight}`}>Timeline</p>
        <h2 className="mt-3 font-tight text-4xl font-extrabold leading-[0.98] tracking-[-0.05em] md:text-5xl">{story.short}, in {story.timeline.length} moments</h2>
      </div>
      <ol className="border-l-2 border-hair md:col-span-8">
        {story.timeline.map((e) =>
        <li key={e.year + e.title} className="relative pb-10 pl-8 last:pb-0">
            <span className={`absolute -left-[9px] top-1.5 h-4 w-4 rounded-full ${a.bg}`} />
            <p className="font-mono text-sm text-stone">{e.year}</p>
            <p className="mt-1 font-tight text-2xl font-bold tracking-tight">{e.title}</p>
            <p className="mt-1 max-w-lg text-base leading-relaxed text-stone">{e.body}</p>
          </li>
        )}
      </ol>
    </section>);

}