import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** One polaroid, tilted, with a handwritten caption. */
export function ImagePolaroidSingle({ story }: TemplateProps) {
  const p = story.photos[0];
  return (
    <section className="flex w-full justify-center bg-crier px-6 py-20">
      <figure className="w-full max-w-md -rotate-2 bg-white p-4 pb-6 shadow-[0_30px_60px_rgba(0,0,0,0.35)]">
        <img src={p.src} alt={p.caption} className="aspect-square w-full object-cover" />
        <figcaption className="mt-4 font-marker text-2xl text-ink">{p.caption}</figcaption>
      </figure>
    </section>);

}