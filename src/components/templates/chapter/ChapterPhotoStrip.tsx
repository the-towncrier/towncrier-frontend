import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** A strip of three photos under the chapter title. */
export function ChapterPhotoStrip({ story }: TemplateProps) {
  const i = Math.min(1, story.chapters.length - 1);
  const ch = story.chapters[i];
  const imgs = [0, 1, 2].map((k) => story.photos[(i + k) % story.photos.length]);
  return (
    <section className="w-full bg-crier px-6 py-16 text-white md:px-14 md:py-20">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 className="font-anton text-5xl uppercase leading-[0.9] md:text-7xl">{ch.title}</h2>
        <p className="font-mono text-xs text-criersoft">Chapter {i + 1}</p>
      </div>
      <div className="mt-8 grid grid-cols-3 gap-2">
        {imgs.map((p, k) => <img key={k} src={p.src} alt={p.caption} className="h-[180px] w-full object-cover md:h-[260px]" />)}
      </div>
      <p className="mt-6 max-w-2xl text-lg text-white/85">{ch.body}</p>
    </section>);

}