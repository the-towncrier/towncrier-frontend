import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Full image with a white caption card overlapping the corner. */
export function ImageCaptionCard({ story }: TemplateProps) {
  const p = story.photos[0];
  return (
    <section className="w-full bg-crierlight px-6 py-16 md:px-14 md:py-20">
      <figure className="relative">
        <img src={p.src} alt={p.caption} className="h-[520px] w-full rounded-[28px] object-cover" />
        <figcaption className="relative -mt-20 ml-6 max-w-sm rounded-[20px] bg-white p-6 shadow-[0_20px_40px_rgba(31,60,136,0.15)] md:absolute md:-bottom-8 md:right-10 md:mt-0">
          <p className="font-mono text-xs text-crier">{story.place}</p>
          <p className="mt-2 font-tight text-xl font-bold leading-snug text-ink">{p.caption}</p>
        </figcaption>
      </figure>
    </section>);

}