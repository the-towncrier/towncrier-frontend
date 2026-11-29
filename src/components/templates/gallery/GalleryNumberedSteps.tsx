import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Images alternating left and right with numbered captions beside. */
export function GalleryNumberedSteps({ story }: TemplateProps) {
  return (
    <section className="w-full space-y-12 bg-white px-6 py-16 text-ink md:px-14 md:py-20">
      {story.photos.map((p, i) =>
      <figure key={p.src} className={`grid items-center gap-6 md:grid-cols-12 ${i % 2 ? 'md:[&>img]:order-2' : ''}`}>
          <img src={p.src} alt={p.caption} className="h-[340px] w-full rounded-[24px] object-cover md:col-span-7" />
          <figcaption className="md:col-span-5">
            <p className="font-anton text-6xl text-crier">{String(i + 1).padStart(2, '0')}</p>
            <p className="mt-2 font-tight text-2xl font-bold leading-snug">{p.caption}</p>
          </figcaption>
        </figure>
      )}
    </section>);

}