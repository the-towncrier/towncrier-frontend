import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Edge-to-edge image with a caption bar. */
export function ImageFullBleed({ story }: TemplateProps) {
  const p = story.photos?.[1] ?? story.photos?.[0] ?? { src: story.image, caption: story.title };
  return (
    <figure className="relative w-full">
      <img src={p.src} alt={p.caption} className="h-[520px] w-full object-cover md:h-[680px]" />
      <figcaption className="absolute bottom-0 left-0 flex max-w-xl items-center gap-3 bg-crier px-6 py-4 text-white md:px-14">
        <span className="font-mono text-xs text-criersoft">{story.place}</span>
        <span className="text-sm">{p.caption}</span>
      </figcaption>
    </figure>);

}