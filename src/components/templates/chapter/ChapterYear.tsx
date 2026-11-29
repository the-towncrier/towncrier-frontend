import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** The chapter pinned to a date from the timeline. */
export function ChapterYear({ story }: TemplateProps) {
  const i = Math.min(2, story.chapters.length - 1);
  const ch = story.chapters[i];
  const ev = story.timeline[Math.min(i, story.timeline.length - 1)];
  return (
    <section className="grid w-full items-end gap-6 bg-crierdeep px-6 py-16 text-white md:grid-cols-12 md:px-14 md:py-20">
      <p className="font-anton text-[30vw] leading-[0.8] text-crier md:col-span-7 md:text-[220px]">{ev?.year ?? story.year}</p>
      <div className="md:col-span-5">
        <p className="font-mono text-xs text-criersoft">Chapter {i + 1}</p>
        <h2 className="mt-2 font-tight text-4xl font-extrabold tracking-[-0.04em] md:text-5xl">{ch.title}</h2>
        <p className="mt-3 text-white/75">{ch.body}</p>
      </div>
    </section>);

}