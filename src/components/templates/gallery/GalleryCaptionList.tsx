import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Small square thumbnails beside long captions. Archive catalogue feel. */
export function GalleryCaptionList({ story }: TemplateProps) {
  return (
    <section className="w-full bg-paperwhite px-6 py-16 text-ink md:px-14 md:py-20">
      <ul className="divide-y divide-hair border-y border-hair">
        {story.photos.map((p, i) =>
        <li key={p.src} className="grid grid-cols-[96px_1fr] items-center gap-5 py-4 md:grid-cols-[60px_120px_1fr]">
            <span className="hidden font-mono text-xs text-crier md:block">{String(i + 1).padStart(3, '0')}</span>
            <img src={p.src} alt="" className="h-24 w-24 object-cover md:h-28 md:w-28" />
            <p className="font-tight text-lg font-semibold">{p.caption}</p>
          </li>
        )}
      </ul>
    </section>);

}