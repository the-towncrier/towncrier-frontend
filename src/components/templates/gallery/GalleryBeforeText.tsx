import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** A big heading and intro on the left, a tight 2×2 grid on the right. */
export function GalleryBeforeText({ story }: TemplateProps) {
  return (
    <section className="grid w-full gap-10 bg-crierlight px-6 py-16 md:grid-cols-12 md:px-14 md:py-20">
      <div className="md:col-span-4">
        <h2 className="font-anton text-6xl uppercase leading-[0.9] text-crier">Seen &amp; recorded</h2>
        <p className="mt-4 text-stone">Images from {story.place}, {story.period}. Some are recreations for illustration.</p>
      </div>
      <div className="grid grid-cols-2 gap-3 md:col-span-8">
        {story.photos.slice(0, 4).map((p) =>
        <figure key={p.src}>
            <img src={p.src} alt={p.caption} className="aspect-square w-full rounded-[18px] object-cover" />
            <figcaption className="mt-2 text-xs text-ink">{p.caption}</figcaption>
          </figure>
        )}
      </div>
    </section>);

}