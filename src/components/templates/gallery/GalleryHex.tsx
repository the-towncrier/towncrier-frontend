import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Hexagonal tiles in a honeycomb. Graphic and patterned. */
export function GalleryHex({ story }: TemplateProps) {
  const hex = 'polygon(25% 0,75% 0,100% 50%,75% 100%,25% 100%,0 50%)';
  return (
    <section className="w-full bg-crierlight px-6 py-16 md:py-20">
      <ul className="mx-auto flex max-w-4xl flex-wrap justify-center gap-2">
        {story.photos.map((p, i) =>
        <li key={p.src} className="w-[200px]" style={{ marginTop: i % 2 ? 90 : 0 }}>
            <img src={p.src} alt={p.caption} className="aspect-[1.15] w-full object-cover" style={{ clipPath: hex }} />
          </li>
        )}
      </ul>
      <p className="mt-8 text-center font-mono text-xs text-ink/70">{story.photos.length} images from {story.short}</p>
    </section>);

}