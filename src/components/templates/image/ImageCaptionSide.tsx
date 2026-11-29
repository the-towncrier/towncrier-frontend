import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** A large image with a long, considered caption beside it. */
export function ImageCaptionSide({ story }: TemplateProps) {
  const p = story.photos?.[4] ?? story.photos?.[0] ?? { src: story.image, caption: story.title };
  return (
    <figure className="grid w-full items-end gap-8 bg-white px-6 py-16 text-ink md:grid-cols-12 md:px-14 md:py-20">
      <img src={p.src} alt={p.caption} className="h-[420px] w-full object-cover md:col-span-9 md:h-[560px]" />
      <figcaption className="border-t-4 border-crier pt-4 md:col-span-3">
        <p className="font-tight text-xl font-bold leading-tight">{p.caption}</p>
        <p className="mt-3 text-sm leading-relaxed text-stone">{story.body[1] ?? story.summary}</p>
      </figcaption>
    </figure>);

}