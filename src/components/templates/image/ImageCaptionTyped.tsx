import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Huge image, tiny typed caption with frame data. Photojournalism style. */
export function ImageCaptionTyped({ story }: TemplateProps) {
  const p = story.photos[0];
  return (
    <figure className="w-full bg-ink">
      <img src={p.src} alt={p.caption} className="h-[600px] w-full object-cover" />
      <figcaption className="flex flex-wrap justify-between gap-2 px-6 py-4 font-mono text-xs text-bone/80 md:px-14">
        <span>{p.caption}</span>
        <span className="text-criersoft">{[story.coords, story.period].filter(Boolean).join(' · ')}</span>
      </figcaption>
    </figure>);

}