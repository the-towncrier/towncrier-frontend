import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Image offset over a solid yellow block. Simple and graphic. */
export function ImageOffsetBlock({ story }: TemplateProps) {
  const p = story.photos[0];
  return (
    <section className="w-full bg-white px-6 py-16 md:px-20 md:py-24">
      <figure className="relative mx-auto max-w-4xl">
        <span className="absolute -bottom-6 -right-6 h-full w-full bg-crier" aria-hidden />
        <img src={p.src} alt={p.caption} className="relative h-[460px] w-full object-cover" />
        <figcaption className="relative mt-10 font-tight text-lg font-bold text-ink">{p.caption}</figcaption>
      </figure>
    </section>);

}