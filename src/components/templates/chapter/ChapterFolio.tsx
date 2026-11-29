import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** A book's chapter page: folio, ornament, centred serif title. */
export function ChapterFolio({ story }: TemplateProps) {
  const i = Math.min(1, story.chapters.length - 1);
  const ch = story.chapters[i];
  const roman = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'][i] ?? String(i + 1);
  return (
    <section className="w-full bg-canvas px-6 py-20 text-center text-ink md:py-24">
      <p className="font-serif text-2xl italic text-crier">Chapter {roman}</p>
      <div className="mx-auto my-6 flex max-w-[200px] items-center gap-3" aria-hidden><span className="h-px flex-1 bg-ink/30" /><span className="h-2 w-2 rotate-45 bg-crier" /><span className="h-px flex-1 bg-ink/30" /></div>
      <h2 className="mx-auto max-w-3xl font-serif text-5xl leading-[1.05] md:text-7xl">{ch.title}</h2>
      <p className="mx-auto mt-6 max-w-xl font-serif text-xl italic text-ink/70">{ch.body}</p>
      <p className="mt-12 font-mono text-[11px] text-ink/50">— {i + 1} —</p>
    </section>);

}