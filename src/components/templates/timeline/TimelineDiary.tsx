import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Dated diary entries on lined pages. */
export function TimelineDiary({ story }: TemplateProps) {
  return (
    <section className="w-full bg-crierdeep px-6 py-16 md:py-20">
      <div className="mx-auto max-w-2xl space-y-5">
        {story.timeline.map((e, i) =>
        <article key={e.year + e.title} className="bg-white px-8 py-6 shadow-[0_14px_28px_rgba(0,0,0,0.3)]" style={{ transform: `rotate(${i % 2 ? 0.6 : -0.6}deg)` }}>
            <p className="border-b border-ink/20 pb-2 font-marker text-xl text-crier">{e.year}</p>
            <p className="mt-3 font-serif text-xl italic text-ink">{e.title}.</p>
            <p className="mt-1 font-serif text-lg text-ink/80">{e.body}</p>
          </article>
        )}
      </div>
    </section>);

}