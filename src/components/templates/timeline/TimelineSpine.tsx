import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { ACCENTS } from '../../../utils/storyAccent';

/** A thick accent spine on dark, titles as large as headlines. Cinematic. */
export function TimelineSpine({ story }: TemplateProps) {
  const a = ACCENTS[story.accent];
  return (
    <section className="w-full bg-ink px-6 py-16 text-bone md:px-14 md:py-24">
      <div className="flex gap-8 md:gap-14">
        <span className={`w-2 shrink-0 rounded-full ${a.bg}`} aria-hidden />
        <ol className="space-y-14">
          {story.timeline.map((e) =>
          <li key={e.year + e.title}>
              <p className="font-mono text-sm text-bone/50">{e.year}</p>
              <p className="mt-2 font-tight text-4xl font-extrabold leading-[0.95] tracking-[-0.05em] md:text-6xl">{e.title}</p>
              <p className="mt-3 max-w-xl text-lg leading-relaxed text-bone/65">{e.body}</p>
            </li>
          )}
        </ol>
      </div>
    </section>);

}