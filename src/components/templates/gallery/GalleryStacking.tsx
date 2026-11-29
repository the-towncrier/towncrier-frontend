import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Full-width images stack over each other as you scroll. */
export function GalleryStacking({ story }: TemplateProps) {
  return (
    <section className="w-full bg-crierdeep px-6 py-16 md:px-14 md:py-20">
      {story.photos.map((p, i) =>
      <figure key={p.src} className="sticky mb-8 overflow-hidden rounded-[28px] shadow-[0_-20px_40px_rgba(0,0,0,0.35)]" style={{ top: 24 + i * 12 }}>
          <img src={p.src} alt={p.caption} className="h-[440px] w-full object-cover" />
          <figcaption className="absolute bottom-4 left-4 rounded-full bg-white px-4 py-2 text-sm text-ink">{String(i + 1).padStart(2, '0')} · {p.caption}</figcaption>
        </figure>
      )}
    </section>);

}