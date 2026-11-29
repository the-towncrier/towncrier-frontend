import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Paragraphs hung on a rail with a year beside each. */
export function ProseYearRail({ story }: TemplateProps) {
  return (
    <section className="w-full bg-paperwhite px-6 py-16 text-ink md:py-20">
      <ol className="mx-auto max-w-3xl border-l-2 border-crier">
        {story.body.map((p, i) =>
        <li key={i} className="relative pb-10 pl-8 last:pb-0">
            <span className="absolute -left-[7px] top-2 h-3 w-3 rounded-full bg-crier" />
            <p className="font-mono text-xs text-crier">{story.timeline[i]?.year ?? ''}</p>
            <p className="mt-1 text-lg leading-[1.75]">{p}</p>
          </li>
        )}
      </ol>
    </section>);

}