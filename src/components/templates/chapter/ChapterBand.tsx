import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { ACCENTS } from '../../../utils/storyAccent';

/** A solid band with the title repeating off the edge. Punctuation between long reads. */
export function ChapterBand({ story }: TemplateProps) {
  const a = ACCENTS[story.accent];
  const ch = story.chapters[1] ?? story.chapters[0];
  return (
    <section className={`w-full overflow-hidden py-14 md:py-20 ${a.bg} ${a.on}`}>
      <div className="flex whitespace-nowrap font-anton text-7xl uppercase leading-none md:text-[140px]" aria-hidden>
        <span className="pr-10">{ch.title}</span>
        <span className="pr-10 opacity-30">{ch.title}</span>
        <span className="opacity-30">{ch.title}</span>
      </div>
      <div className="mt-10 flex flex-wrap items-end justify-between gap-6 px-6 md:px-14">
        <p className="max-w-xl text-xl font-medium leading-snug">{ch.body}</p>
        <p className="font-mono text-xs">Chapter 02 / 0{story.chapters.length}</p>
      </div>
      <h2 className="sr-only">{ch.title}</h2>
    </section>);

}