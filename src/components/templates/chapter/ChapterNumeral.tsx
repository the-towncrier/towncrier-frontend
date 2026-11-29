import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { ACCENTS } from '../../../utils/storyAccent';

/** One huge numeral carries the whole opener. */
export function ChapterNumeral({ story }: TemplateProps) {
  const a = ACCENTS[story.accent];
  const ch = story.chapters[1] ?? story.chapters[0];
  return (
    <section className="grid w-full items-end gap-6 bg-crier px-6 py-16 text-bone md:grid-cols-12 md:px-14 md:py-24">
      <p className={`font-anton text-[200px] leading-[0.78] md:col-span-4 md:text-[300px] ${a.onDark}`}>2</p>
      <div className="md:col-span-8 md:pb-6">
        <p className="font-mono text-xs text-bone/50">Chapter two of {story.chapters.length}</p>
        <h2 className="mt-3 font-tight text-5xl font-extrabold leading-[0.95] tracking-[-0.05em] md:text-7xl">{ch.title}</h2>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-bone/70">{ch.body}</p>
      </div>
    </section>);

}