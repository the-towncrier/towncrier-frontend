import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Alternating wide and narrow rows for an editorial rhythm. */
export function GalleryRhythm({ story }: TemplateProps) {
  const rows: (typeof story.photos)[] = [];
  story.photos.forEach((p, i) => {
    if (i % 3 === 0) rows.push([p]);else
    rows[rows.length - 1].push(p);
  });
  return (
    <section className="w-full space-y-3 bg-canvas px-6 py-16 md:px-14 md:py-20">
      {rows.map((row, r) =>
      <div key={r} className={`grid gap-3 ${row.length === 3 ? r % 2 ? 'md:grid-cols-[1fr_1fr_2fr]' : 'md:grid-cols-[2fr_1fr_1fr]' : row.length === 2 ? 'md:grid-cols-2' : ''}`}>
          {row.map((p) =>
        <figure key={p.src} className="relative">
              <img src={p.src} alt={p.caption} className="h-[280px] w-full object-cover" />
              <figcaption className="absolute bottom-2 left-2 bg-white px-2 py-1 text-[11px] text-ink">{p.caption}</figcaption>
            </figure>
        )}
        </div>
      )}
    </section>);

}