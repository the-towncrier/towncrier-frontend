import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Clean tiles; captions slide up in blue on hover or focus. */
export function GalleryHoverCaption({ story }: TemplateProps) {
  return (
    <section className="w-full bg-ink px-6 py-16 md:px-14 md:py-20">
      <ul className="grid grid-cols-2 gap-2 md:grid-cols-3">
        {story.photos.map((p) =>
        <li key={p.src} tabIndex={0} className="group relative aspect-square overflow-hidden focus:outline-none focus-visible:ring-4 focus-visible:ring-criersoft">
            <img src={p.src} alt={p.caption} className="h-full w-full object-cover" />
            <p className="absolute inset-x-0 bottom-0 translate-y-full bg-crier p-4 text-sm text-white transition-transform duration-200 ease-out group-hover:translate-y-0 group-focus:translate-y-0">{p.caption}</p>
          </li>
        )}
      </ul>
    </section>);

}