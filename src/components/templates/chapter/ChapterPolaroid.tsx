import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { ACCENTS } from '../../../utils/storyAccent';

/** A pinned print with a handwritten caption. Human, warm, scrapbook-modern. */
export function ChapterPolaroid({ story }: TemplateProps) {
  const a = ACCENTS[story.accent];
  const ch = story.chapters[1] ?? story.chapters[0];
  return (
    <section className="grid w-full items-center gap-12 bg-paperwhite px-6 py-16 text-ink md:grid-cols-2 md:px-14 md:py-24">
      <div className="relative mx-auto w-full max-w-[420px] -rotate-3 bg-white p-4 pb-16 shadow-[0_24px_50px_rgba(15,19,28,0.18)]">
        <span className={`absolute -top-3 left-1/2 h-7 w-24 -translate-x-1/2 rotate-2 opacity-80 ${a.bg}`} aria-hidden />
        <img src={(story.gallery[1] ?? story.image)} alt="" className="h-[340px] w-full object-cover" />
        <p className="absolute bottom-4 left-5 font-marker text-xl">{story.place}, {story.period}</p>
      </div>
      <div>
        <p className="font-marker text-2xl text-stone">chapter two →</p>
        <h2 className="mt-3 font-tight text-5xl font-extrabold leading-[0.95] tracking-[-0.05em] md:text-6xl">{ch.title}</h2>
        <p className="mt-5 max-w-md text-lg leading-[1.7] text-stone">{ch.body}</p>
      </div>
    </section>);

}