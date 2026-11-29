import React, { useState } from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** A caption index on the left drives the image on the right. */
export function GalleryIndex({ story }: TemplateProps) {
  const [i, setI] = useState(0);
  return (
    <section className="grid w-full gap-8 bg-white px-6 py-16 text-ink md:grid-cols-12 md:px-14 md:py-20">
      <ol className="md:col-span-5">
        {story.photos.map((p, k) =>
        <li key={p.src}>
            <button type="button" onMouseEnter={() => setI(k)} onFocus={() => setI(k)} onClick={() => setI(k)} className={`flex w-full gap-4 border-b border-hair py-4 text-left transition-colors duration-150 ${k === i ? 'text-crier' : 'text-ink/45 hover:text-ink'}`}>
              <span className="font-mono text-xs">{String(k + 1).padStart(2, '0')}</span>
              <span className="font-tight text-lg font-bold">{p.caption}</span>
            </button>
          </li>
        )}
      </ol>
      <img src={story.photos[i].src} alt={story.photos[i].caption} className="h-[420px] w-full rounded-[24px] object-cover md:col-span-7 md:h-[520px]" />
    </section>);

}