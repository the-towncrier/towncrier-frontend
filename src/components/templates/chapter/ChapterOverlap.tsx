import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { ACCENTS } from '../../../utils/storyAccent';

/** Wide photo with the title block overlapping its bottom edge. */
export function ChapterOverlap({ story }: TemplateProps) {
  const a = ACCENTS[story.accent];
  const ch = story.chapters[1] ?? story.chapters[0];
  return (
    <section className="w-full bg-bone pb-16 text-ink">
      <img src={(story.gallery[2] ?? story.image)} alt="" className="h-[380px] w-full object-cover md:h-[460px]" />
      <div className="relative -mt-24 px-6 md:px-14">
        <div className="max-w-2xl bg-white p-8 shadow-[0_24px_60px_rgba(15,19,28,0.12)] md:p-12">
          <p className={`font-mono text-xs ${a.onLight}`}>Chapter 2</p>
          <h2 className="mt-3 font-tight text-4xl font-extrabold leading-[0.98] tracking-[-0.05em] md:text-6xl">{ch.title}</h2>
          <p className="mt-5 text-lg leading-[1.7] text-stone">{ch.body}</p>
        </div>
      </div>
    </section>);

}