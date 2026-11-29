import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Image with numbered notes beneath, drawn from the story's facts. */
export function ImageNumberedNotes({ story }: TemplateProps) {
  const p = story.photos[0];
  return (
    <section className="w-full bg-paperwhite px-6 py-16 text-ink md:px-14 md:py-20">
      <img src={p.src} alt={p.caption} className="h-[480px] w-full rounded-[24px] object-cover" />
      <ol className="mt-8 grid gap-6 md:grid-cols-3">
        {story.facts.slice(0, 3).map((f, i) =>
        <li key={f.hook} className="flex gap-4">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-crier font-mono text-sm text-white">{i + 1}</span>
            <span><span className="block font-tight font-bold">{f.hook}</span><span className="text-sm text-stone">{f.reveal}</span></span>
          </li>
        )}
      </ol>
    </section>);

}