import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Chapter title as a sticky note on a corkboard of blue. */
export function ChapterSticky({ story }: TemplateProps) {
  const i = Math.min(1, story.chapters.length - 1);
  const ch = story.chapters[i];
  return (
    <section className="flex w-full justify-center bg-crier px-6 py-20">
      <div className="w-full max-w-md -rotate-2 bg-criersoft p-8 shadow-[0_24px_40px_rgba(0,0,0,0.3)]">
        <p className="font-marker text-xl text-crier">Part {i + 1}</p>
        <h2 className="mt-3 font-marker text-4xl leading-tight text-ink">{ch.title}</h2>
        <p className="mt-4 text-ink/80">{ch.body}</p>
      </div>
    </section>);

}