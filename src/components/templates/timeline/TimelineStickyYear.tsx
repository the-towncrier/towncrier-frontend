import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Each year sticks to the left as its event scrolls by. */
export function TimelineStickyYear({ story }: TemplateProps) {
  return (
    <section className="w-full bg-white px-6 py-16 text-ink md:px-14 md:py-20">
      {story.timeline.map((e) =>
      <div key={e.year + e.title} className="grid gap-4 border-t border-hair py-8 md:grid-cols-[260px_1fr]">
          <p className="font-anton text-6xl leading-none text-crier md:sticky md:top-6 md:self-start md:text-7xl">{e.year}</p>
          <div className="md:min-h-[160px]"><p className="font-tight text-2xl font-bold">{e.title}</p><p className="mt-2 max-w-xl text-lg text-stone">{e.body}</p></div>
        </div>
      )}
    </section>);

}