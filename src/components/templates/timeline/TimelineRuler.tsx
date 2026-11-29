import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { ACCENTS } from '../../../utils/storyAccent';

/** A measuring ruler with events marked on it. Precise and graphic. */
export function TimelineRuler({ story }: TemplateProps) {
  const a = ACCENTS[story.accent];
  const n = story.timeline.length;
  return (
    <section className="w-full overflow-x-auto bg-white px-6 py-16 text-ink md:px-14 md:py-20">
      <h2 className="font-anton text-5xl uppercase md:text-7xl">Measured in years</h2>
      <div className="relative mt-12 min-w-[760px]">
        <div className={`relative h-16 border-2 border-ink ${a.bg}`}>
          {Array.from({ length: 61 }).map((_, i) =>
          <span key={i} className="absolute top-0 w-px bg-ink" style={{ left: `${i / 60 * 100}%`, height: i % 10 === 0 ? 36 : i % 5 === 0 ? 24 : 12 }} />
          )}
        </div>
        <ol className="relative mt-4 h-[170px]">
          {story.timeline.map((e, i) =>
          <li key={e.year + e.title} className="absolute top-0 w-[150px]" style={{ left: `calc(${i / (n - 1) * 100}% - ${i / (n - 1) * 150}px)` }}>
              <p className="font-mono text-sm font-semibold">{e.year}</p>
              <p className="mt-1 font-tight text-base font-bold leading-tight">{e.title}</p>
              <p className="mt-1 text-xs leading-snug text-stone">{e.body}</p>
            </li>
          )}
        </ol>
      </div>
    </section>);

}