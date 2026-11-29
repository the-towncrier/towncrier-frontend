import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** An outlined numeral fills the band; the title sits on top. */
export function ChapterOutline({ story }: TemplateProps) {
  const i = Math.min(1, story.chapters.length - 1);
  const ch = story.chapters[i];
  return (
    <section className="relative w-full overflow-hidden bg-crier px-6 py-20 text-white md:px-14 md:py-24">
      <span className="pointer-events-none absolute -right-6 top-1/2 -translate-y-1/2 font-anton text-[48vw] leading-none text-transparent [-webkit-text-stroke:2px_#9db4f0] md:text-[420px]" aria-hidden>{i + 1}</span>
      <div className="relative max-w-2xl">
        <p className="font-mono text-xs text-tc-sun">Chapter {i + 1} of {story.chapters.length}</p>
        <h2 className="mt-3 font-anton text-6xl uppercase leading-[0.88] md:text-8xl">{ch.title}</h2>
        <p className="mt-5 text-lg text-white/85">{ch.body}</p>
      </div>
    </section>);

}