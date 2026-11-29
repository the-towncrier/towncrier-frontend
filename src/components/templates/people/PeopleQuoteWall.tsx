import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Each person's line, set as a big statement in a masonry wall. */
export function PeopleQuoteWall({ story }: TemplateProps) {
  const tones = ['bg-white text-ink', 'bg-crier text-white', 'bg-crierlight text-ink', 'bg-crierdeep text-white'];
  return (
    <section className="w-full bg-crierlight px-6 py-16 md:px-14 md:py-20">
      <div className="gap-4 md:columns-2 lg:columns-3">
        {story.people.map((p, i) =>
        <figure key={p.name} className={`mb-4 break-inside-avoid rounded-[24px] p-7 ${tones[i % tones.length]}`}>
            <p className="font-tight text-2xl font-bold leading-snug">{p.line}</p>
            <figcaption className="mt-5 text-sm opacity-75">{p.name} · {p.role}</figcaption>
          </figure>
        )}
      </div>
    </section>);

}