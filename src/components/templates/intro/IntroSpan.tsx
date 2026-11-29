import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** First and last year joined by a bar, with the summary underneath. */
export function IntroSpan({ story }: TemplateProps) {
  const first = story.timeline[0];
  const last = story.timeline[story.timeline.length - 1];
  return (
    <section className="w-full bg-ink px-6 py-16 text-bone md:px-14 md:py-20">
      <div className="flex items-center gap-4">
        <span className="font-anton text-5xl text-criersoft md:text-7xl">{first?.year}</span>
        <span className="relative h-1 flex-1 rounded-full bg-crier">
          {story.timeline.slice(1, -1).map((e, i, arr) =>
          <span key={e.year + e.title} className="absolute top-1/2 h-3 w-3 -translate-y-1/2 rounded-full bg-tc-sun" style={{ left: `${(i + 1) / (arr.length + 1) * 100}%` }} />
          )}
        </span>
        <span className="font-anton text-5xl text-tc-sun md:text-7xl">{last?.year}</span>
      </div>
      <p className="mt-10 max-w-3xl text-xl leading-relaxed text-bone/85">{story.summary}</p>
    </section>);

}