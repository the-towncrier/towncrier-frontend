import React, { useState } from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** One main image with a row of thumbnails to switch. */
export function GalleryThumbStrip({ story }: TemplateProps) {
  const [i, setI] = useState(0);
  const p = story.photos[i];
  return (
    <section className="w-full bg-white px-6 py-16 text-ink md:px-14 md:py-20">
      <img src={p.src} alt={p.caption} className="h-[420px] w-full rounded-[24px] object-cover md:h-[540px]" />
      <p className="mt-3 text-stone">{p.caption}</p>
      <ul className="mt-5 flex gap-3 overflow-x-auto pb-2">
        {story.photos.map((ph, k) =>
        <li key={ph.src} className="shrink-0">
            <button type="button" onClick={() => setI(k)} aria-label={ph.caption} aria-pressed={k === i} className={`block overflow-hidden rounded-[12px] ring-offset-2 transition-[opacity,box-shadow] duration-150 ${k === i ? 'ring-[3px] ring-crier' : 'opacity-60 hover:opacity-100'}`}>
              <img src={ph.src} alt="" className="h-20 w-28 object-cover" />
            </button>
          </li>
        )}
      </ul>
    </section>);

}