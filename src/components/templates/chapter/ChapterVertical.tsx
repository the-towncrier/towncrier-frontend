import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { ACCENTS } from '../../../utils/storyAccent';

/** A vertical running label along the edge, title pushed to the bottom corner. */
export function ChapterVertical({ story }: TemplateProps) {
  const a = ACCENTS[story.accent];
  const ch = story.chapters[1] ?? story.chapters[0];
  return (
    <section className="relative flex min-h-[520px] w-full bg-ink text-bone">
      <p className={`shrink-0 border-r border-line px-4 py-8 font-anton text-5xl uppercase md:px-6 md:text-7xl ${a.onDark}`} style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}>
        {story.short}
      </p>
      <div className="relative flex flex-1 flex-col justify-between overflow-hidden px-6 py-10 md:px-14">
        <img src={(story.gallery[3] ?? story.image)} alt="" className="bw absolute right-0 top-0 h-full w-1/2 object-cover opacity-50" />
        <p className="relative font-mono text-xs text-bone/60">02 — {story.period}</p>
        <div className="relative max-w-2xl">
          <h2 className="font-tight text-5xl font-extrabold leading-[0.95] tracking-[-0.05em] md:text-7xl">{ch.title}</h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-bone/70">{ch.body}</p>
        </div>
      </div>
    </section>);

}