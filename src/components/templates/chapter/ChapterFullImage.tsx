import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Chapter title over a full-bleed photo. */
export function ChapterFullImage({ story }: TemplateProps) {
  const i = Math.min(2, story.chapters.length - 1);
  const ch = story.chapters[i];
  return (
    <section className="relative flex min-h-[520px] w-full items-end overflow-hidden bg-ink text-white">
      <img src={(story.gallery[2] ?? story.image)} alt="" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-x-0 bottom-0 h-2/3 bg-ink/70" />
      <div className="relative px-6 pb-12 md:px-14">
        <p className="font-mono text-xs text-criersoft">Chapter {i + 1}</p>
        <h2 className="mt-2 font-anton text-6xl uppercase leading-[0.9] md:text-8xl">{ch.title}</h2>
        <p className="mt-4 max-w-xl text-lg text-white/80">{ch.body}</p>
      </div>
    </section>);

}