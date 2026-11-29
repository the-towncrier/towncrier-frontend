import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Photos taped into a scrapbook with marker notes. */
export function GalleryScrapbook({ story }: TemplateProps) {
  const tilt = [-4, 3, -2, 5, -3, 2];
  return (
    <section className="w-full bg-canvas px-6 py-16 md:px-14 md:py-20">
      <div className="grid gap-10 md:grid-cols-3">
        {story.photos.map((p, i) =>
        <figure key={p.src} className="relative" style={{ transform: `rotate(${tilt[i % tilt.length]}deg)`, marginTop: i % 3 === 1 ? 40 : 0 }}>
            <span className="absolute -left-3 -top-3 h-6 w-16 -rotate-12 bg-criersoft/80" aria-hidden />
            <span className="absolute -right-3 -top-3 h-6 w-16 rotate-12 bg-tc-sun/80" aria-hidden />
            <img src={p.src} alt={p.caption} className="h-[240px] w-full border-[8px] border-white object-cover shadow-md" />
            <figcaption className="mt-3 font-marker text-lg text-crier">{p.caption}</figcaption>
          </figure>
        )}
      </div>
    </section>);

}