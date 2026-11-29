import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** A screenplay scene heading. For dramatic retellings. */
export function ChapterScene({ story }: TemplateProps) {
  const i = Math.min(1, story.chapters.length - 1);
  const ch = story.chapters[i];
  const place = story.places[i % Math.max(1, story.places.length)]?.name ?? story.place;
  const when = story.timeline[i % Math.max(1, story.timeline.length)]?.year ?? story.year;
  return (
    <section className="w-full bg-white px-6 py-16 font-mono text-ink md:py-20">
      <div className="mx-auto max-w-2xl">
        <p className="text-sm text-stone">SCENE {i + 1}</p>
        <p className="mt-3 text-xl font-bold uppercase">EXT. {place} — {when}</p>
        <p className="mt-6 text-base leading-relaxed">{ch.body}</p>
        <p className="mt-8 text-center text-sm uppercase tracking-[0.3em] text-crier">{ch.title}</p>
      </div>
    </section>);

}