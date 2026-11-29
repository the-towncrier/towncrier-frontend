import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** A bento grid: one hero image, the rest fitted around it. */
export function GalleryBento({ story }: TemplateProps) {
  const [lead, ...rest] = story.photos;
  return (
    <section className="w-full bg-white px-6 py-16 md:px-14 md:py-20">
      <div className="grid auto-rows-[200px] gap-3 md:grid-cols-4">
        <figure className="relative overflow-hidden rounded-[24px] md:col-span-2 md:row-span-2">
          <img src={lead.src} alt={lead.caption} className="h-full w-full object-cover" />
          <figcaption className="absolute bottom-3 left-3 rounded-full bg-white px-3 py-1.5 text-xs text-ink">{lead.caption}</figcaption>
        </figure>
        {rest.slice(0, 4).map((p) => <img key={p.src} src={p.src} alt={p.caption} className="h-full w-full rounded-[20px] object-cover" />)}
      </div>
    </section>);

}