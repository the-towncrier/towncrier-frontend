import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { ACCENTS } from '../../../utils/storyAccent';

/** Tall image left, chapter text right. The everyday workhorse. */
export function ChapterSideImage({ story }: TemplateProps) {
  const a = ACCENTS[story.accent];
  const ch = story.chapters[1] ?? story.chapters[0];
  return (
    <section className="grid w-full bg-bone text-ink md:grid-cols-12">
      <img src={(story.gallery[1] ?? story.image)} alt="" className="h-[340px] w-full object-cover md:col-span-5 md:h-[560px]" />
      <div className="flex flex-col justify-center px-6 py-12 md:col-span-7 md:px-16">
        <p className={`font-mono text-xs ${a.onLight}`}>02 · {story.short}</p>
        <h2 className="mt-4 font-tight text-4xl font-extrabold leading-[0.98] tracking-[-0.05em] md:text-6xl">{ch.title}</h2>
        <p className="mt-6 max-w-lg text-lg leading-[1.7] text-stone">{ch.body}</p>
        <div className={`mt-8 h-1 w-16 ${a.bg}`} />
      </div>
    </section>);

}