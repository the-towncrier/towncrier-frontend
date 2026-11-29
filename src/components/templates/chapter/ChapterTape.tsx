import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Crossing strips of tape. For turning points and conflict. */
export function ChapterTape({ story }: TemplateProps) {
  const i = Math.min(2, story.chapters.length - 1);
  const ch = story.chapters[i];
  const strip = Array.from({ length: 8 }).map(() => `CHAPTER ${i + 1}`).join('  ●  ');
  return (
    <section className="relative w-full overflow-hidden bg-ink py-24">
      <p className="absolute left-[-10%] right-[-10%] top-10 -rotate-6 whitespace-nowrap bg-criersoft py-2 font-anton text-xl text-ink" aria-hidden>{strip}</p>
      <p className="absolute bottom-10 left-[-10%] right-[-10%] rotate-3 whitespace-nowrap bg-crier py-2 font-anton text-xl text-white" aria-hidden>{strip}</p>
      <div className="relative mx-auto max-w-3xl px-6 py-10 text-center text-white">
        <h2 className="font-anton text-6xl uppercase leading-[0.9] md:text-8xl">{ch.title}</h2>
        <p className="mt-4 text-lg text-white/80">{ch.body}</p>
      </div>
    </section>);

}