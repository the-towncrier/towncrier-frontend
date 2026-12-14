import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** A white card floating over a wide image. */
export function ChapterFloatingCard({ story }: TemplateProps) {
  const i = Math.min(2, story.chapters.length - 1);
  const ch = story.chapters[i];
  return (
    <section className="relative w-full bg-crier px-6 py-16 md:px-14 md:py-24">
      <img src={(story.gallery[3] ?? story.image)} alt="" className="absolute inset-0 h-full w-full object-cover opacity-50 mix-blend-luminosity" />
      <div className="relative max-w-lg rounded-[28px] bg-white p-8 text-ink shadow-[0_30px_60px_rgba(0,0,0,0.25)] md:p-10">
        <p className="font-anton text-6xl text-crier">{String(i + 1).padStart(2, '0')}</p>
        <h2 className="mt-3 font-tight text-4xl font-extrabold leading-tight tracking-[-0.04em]">{ch.title}</h2>
        <p className="mt-3 text-stone">{ch.body}</p>
      </div>
    </section>);

}