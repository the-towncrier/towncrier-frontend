import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** A pool of light on a dark stage; the title steps into it. */
export function ChapterSpotlight({ story }: TemplateProps) {
  const i = Math.min(1, story.chapters.length - 1);
  const ch = story.chapters[i];
  return (
    <section className="relative flex min-h-[460px] w-full items-center justify-center overflow-hidden bg-ink px-6 py-16 text-center">
      <span className="absolute left-1/2 top-[-30%] h-[130%] w-[60%] -translate-x-1/2 bg-crier/40 [clip-path:polygon(42%_0,58%_0,100%_100%,0_100%)]" aria-hidden />
      <span className="absolute bottom-10 left-1/2 h-16 w-[60%] -translate-x-1/2 rounded-[50%] bg-crier/50" aria-hidden />
      <div className="relative">
        <p className="font-mono text-xs text-tc-sun">Act {i + 1}</p>
        <h2 className="mt-3 max-w-3xl font-anton text-6xl uppercase leading-[0.9] text-white md:text-8xl">{ch.title}</h2>
        <p className="mx-auto mt-4 max-w-lg text-white/75">{ch.body}</p>
      </div>
    </section>);

}