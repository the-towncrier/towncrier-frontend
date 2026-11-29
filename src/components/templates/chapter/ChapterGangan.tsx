import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { Gangan } from '../../mascot/Gangan';

/** Gangan introduces the next chapter. */
export function ChapterGangan({ story }: TemplateProps) {
  const i = Math.min(2, story.chapters.length - 1);
  const ch = story.chapters[i];
  return (
    <section className="w-full bg-crierlight px-6 py-16 md:px-14 md:py-20">
      <div className="flex flex-col items-center gap-6 text-center">
        <Gangan mood="curious" size={150} trackCursor={false} label="" />
        <p className="font-marker text-2xl text-crier">Next up, chapter {i + 1}…</p>
        <h2 className="max-w-4xl font-tight text-5xl font-extrabold leading-[0.95] tracking-[-0.05em] text-ink md:text-7xl">{ch.title}</h2>
        <p className="max-w-xl text-lg text-stone">{ch.body}</p>
      </div>
    </section>);

}