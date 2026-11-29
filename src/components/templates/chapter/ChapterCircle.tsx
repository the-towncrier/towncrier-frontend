import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** A yellow disc carries the number; the title wraps beside it. */
export function ChapterCircle({ story }: TemplateProps) {
  const i = Math.min(1, story.chapters.length - 1);
  const ch = story.chapters[i];
  return (
    <section className="flex w-full flex-col items-start gap-8 bg-crierdeep px-6 py-16 text-white md:flex-row md:items-center md:px-14 md:py-20">
      <span className="flex h-40 w-40 shrink-0 items-center justify-center rounded-full bg-criersoft font-anton text-8xl text-ink md:h-56 md:w-56 md:text-9xl">{i + 1}</span>
      <div>
        <h2 className="font-tight text-5xl font-extrabold leading-[0.95] tracking-[-0.05em] md:text-6xl">{ch.title}</h2>
        <p className="mt-4 max-w-xl text-lg text-white/80">{ch.body}</p>
      </div>
    </section>);

}