import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Blue and yellow halves with the chapter number straddling the seam. */
export function ChapterSplitColor({ story }: TemplateProps) {
  const i = Math.min(2, story.chapters.length - 1);
  const ch = story.chapters[i];
  return (
    <section className="relative grid w-full md:grid-cols-2">
      <div className="flex min-h-[260px] items-end bg-crier p-8 text-white md:min-h-[460px] md:p-14">
        <h2 className="font-anton text-5xl uppercase leading-[0.9] md:text-7xl">{ch.title}</h2>
      </div>
      <div className="flex min-h-[200px] items-end bg-crierlight p-8 text-ink md:min-h-[460px] md:p-14">
        <p className="max-w-sm text-xl">{ch.body}</p>
      </div>
      <span className="pointer-events-none absolute left-1/2 top-8 hidden -translate-x-1/2 font-anton text-[220px] leading-none text-white mix-blend-difference md:block" aria-hidden>{i + 1}</span>
    </section>);

}