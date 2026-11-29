import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** A masonry wall of mixed heights. */
export function GalleryMasonry({ story }: TemplateProps) {
  const heights = ['h-[320px]', 'h-[220px]', 'h-[400px]', 'h-[260px]', 'h-[300px]', 'h-[240px]'];
  return (
    <section className="w-full bg-white px-6 py-16 md:px-14 md:py-20">
      <h2 className="font-tight text-4xl font-extrabold tracking-[-0.05em] text-ink md:text-5xl">The picture wall</h2>
      <div className="mt-10 gap-4 sm:columns-2 lg:columns-3">
        {story.photos.map((p, i) =>
        <figure key={p.src} className="mb-4 break-inside-avoid">
            <img src={p.src} alt={p.caption} className={`w-full rounded-[18px] object-cover ${heights[i % heights.length]}`} />
            <figcaption className="mt-2 text-sm text-stone">{p.caption}</figcaption>
          </figure>
        )}
      </div>
    </section>);

}