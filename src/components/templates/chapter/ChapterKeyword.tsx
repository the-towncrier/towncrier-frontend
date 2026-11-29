import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** One giant word from the title stands for the whole chapter. */
export function ChapterKeyword({ story }: TemplateProps) {
  const i = Math.min(1, story.chapters.length - 1);
  const ch = story.chapters[i];
  const word = ch.title.split(/\s+/).sort((a, b) => b.length - a.length)[0] ?? ch.title;
  return (
    <section className="w-full overflow-hidden bg-crierlight px-6 py-16 text-ink md:px-14 md:py-20">
      <p className="font-mono text-xs">Chapter {i + 1}</p>
      <p className="mt-2 whitespace-nowrap font-anton text-[22vw] uppercase leading-[0.85] md:text-[200px]">{word.replace(/[^\p{L}\p{N}'-]/gu, '')}</p>
      <div className="mt-6 grid gap-4 border-t-2 border-ink pt-5 md:grid-cols-2">
        <h2 className="font-tight text-3xl font-extrabold tracking-[-0.04em]">{ch.title}</h2>
        <p className="text-lg">{ch.body}</p>
      </div>
    </section>);

}