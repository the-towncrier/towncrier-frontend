import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** The image in brand-blue duotone. Unifies mixed-quality archive photos. */
export function ImageDuotoneBlue({ story }: TemplateProps) {
  const p = story.photos[0];
  return (
    <figure className="relative w-full bg-crier">
      <img src={p.src} alt={p.caption} className="h-[560px] w-full object-cover mix-blend-luminosity grayscale" />
      <div className="absolute inset-0 bg-crier mix-blend-multiply" aria-hidden />
      <figcaption className="absolute bottom-6 left-6 max-w-md bg-white px-4 py-3 font-tight font-bold text-ink">{p.caption}</figcaption>
    </figure>);

}