import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** An even, calm grid with numbered captions underneath. */
export function GalleryGrid({ story }: TemplateProps) {
  return (
    <section className="w-full bg-paperwhite px-6 py-16 text-ink md:px-14 md:py-20">
      <ul className="grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {story.photos.map((p, i) =>
        <li key={p.src}>
            <img src={p.src} alt={p.caption} className="aspect-[4/3] w-full object-cover" />
            <p className="mt-3 flex gap-3 text-sm"><span className="font-mono text-crier">{String(i + 1).padStart(2, '0')}</span>{p.caption}</p>
          </li>
        )}
      </ul>
    </section>);

}