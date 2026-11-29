import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Each event as a newspaper clipping in a masonry wall. */
export function TimelineClippings({ story }: TemplateProps) {
  return (
    <section className="w-full bg-crier px-6 py-16 md:px-14 md:py-20">
      <div className="gap-4 md:columns-2 lg:columns-3">
        {story.timeline.map((e, i) =>
        <article key={e.year + e.title} className="mb-4 break-inside-avoid bg-paperwhite p-5 text-ink" style={{ transform: `rotate(${[-1, 1, -0.5, 0.8][i % 4]}deg)` }}>
            <p className="flex justify-between border-b border-ink pb-1 font-mono text-[10px]"><span>THE TOWNCRIER</span><span>{e.year}</span></p>
            <h3 className="mt-3 font-serif text-2xl leading-tight">{e.title}</h3>
            <p className="mt-2 text-justify text-sm leading-relaxed text-ink/80">{e.body}</p>
          </article>
        )}
      </div>
    </section>);

}