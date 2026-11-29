import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** The image in an arch, caption beneath in serif. */
export function ImageArchCrop({ story }: TemplateProps) {
  const p = story.photos[1] ?? story.photos[0];
  return (
    <section className="flex w-full flex-col items-center bg-canvas px-6 py-16 md:py-20">
      <img src={p.src} alt={p.caption} className="h-[520px] w-full max-w-[420px] rounded-t-full object-cover" />
      <p className="mt-6 max-w-md text-center font-serif text-2xl italic text-ink">{p.caption}</p>
    </section>);

}