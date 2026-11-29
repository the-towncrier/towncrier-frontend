import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Full-width images one after another, captions in a blue bar. */
export function GalleryFullScreenScroll({ story }: TemplateProps) {
  return (
    <section className="w-full bg-ink">
      {story.photos.map((p, i) =>
      <figure key={p.src}>
          <img src={p.src} alt={p.caption} className="h-[520px] w-full object-cover" />
          <figcaption className="flex items-center gap-4 bg-crier px-6 py-3 text-white md:px-14">
            <span className="font-mono text-xs text-tc-sun">{String(i + 1).padStart(2, '0')}</span>
            <span className="text-sm">{p.caption}</span>
          </figcaption>
        </figure>
      )}
    </section>);

}