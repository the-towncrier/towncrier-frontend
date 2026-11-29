import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Polaroids taped to a wall, handwritten captions. */
export function GalleryPolaroidWall({ story }: TemplateProps) {
  const tilt = [-4, 3, -2, 5, -3, 2];
  return (
    <section className="w-full bg-crierlight px-6 py-16 md:px-14 md:py-20">
      <ul className="flex flex-wrap justify-center gap-8">
        {story.photos.map((p, i) =>
        <li key={p.src} className="relative w-[240px] bg-white p-3 pb-5 shadow-[0_16px_32px_rgba(31,60,136,0.2)]" style={{ transform: `rotate(${tilt[i % tilt.length]}deg)` }}>
            <span className="absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 bg-tc-sun/80" aria-hidden />
            <img src={p.src} alt={p.caption} className="h-[200px] w-full object-cover" />
            <p className="mt-3 font-marker text-lg leading-tight text-ink">{p.caption}</p>
          </li>
        )}
      </ul>
    </section>);

}