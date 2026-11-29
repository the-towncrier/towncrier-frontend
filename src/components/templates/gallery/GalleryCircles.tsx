import React, { useState } from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Round crops in a row; the chosen one grows and shows its caption. */
export function GalleryCircles({ story }: TemplateProps) {
  const [i, setI] = useState(0);
  return (
    <section className="w-full bg-crier px-6 py-16 text-white md:px-14 md:py-20">
      <ul className="flex flex-wrap items-center justify-center gap-4">
        {story.photos.map((p, k) =>
        <li key={p.src}>
            <button type="button" onClick={() => setI(k)} aria-label={p.caption} aria-pressed={k === i} className={`block overflow-hidden rounded-full border-4 transition-[width,height,border-color] duration-200 ease-out ${k === i ? 'h-56 w-56 border-tc-sun' : 'h-28 w-28 border-white/30 hover:border-white'}`}>
              <img src={p.src} alt="" className="h-full w-full object-cover" />
            </button>
          </li>
        )}
      </ul>
      <p className="mt-8 text-center font-serif text-2xl italic" aria-live="polite">{story.photos[i].caption}</p>
    </section>);

}