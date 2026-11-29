import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** The place name set huge across the bottom of the image. */
export function ImageHorizonWord({ story }: TemplateProps) {
  const p = story.photos[0];
  return (
    <figure className="relative w-full overflow-hidden bg-crier">
      <img src={p.src} alt={p.caption} className="h-[560px] w-full object-cover" />
      <p className="absolute inset-x-0 bottom-[-0.12em] whitespace-nowrap px-4 font-anton text-[20vw] uppercase leading-none text-white mix-blend-overlay md:text-[200px]" aria-hidden>{story.place.split(',')[0]}</p>
      <figcaption className="absolute left-6 top-6 rounded-full bg-white px-4 py-2 text-sm text-ink">{p.caption}</figcaption>
    </figure>);

}