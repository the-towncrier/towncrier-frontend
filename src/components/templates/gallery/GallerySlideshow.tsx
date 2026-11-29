import React, { useState } from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Big stage plus a thumbnail rail. The classic, done crisp. */
export function GallerySlideshow({ story }: TemplateProps) {
  const [i, setI] = useState(0);
  const p = story.photos[i];
  return (
    <section className="grid w-full gap-6 bg-white px-6 py-16 text-ink md:grid-cols-12 md:px-14 md:py-20">
      <div className="md:col-span-9">
        <img src={p.src} alt={p.caption} className="h-[380px] w-full rounded-[24px] object-cover md:h-[520px]" />
      </div>
      <div className="flex flex-col md:col-span-3">
        <p className="font-mono text-xs text-crier">{String(i + 1).padStart(2, '0')} / {String(story.photos.length).padStart(2, '0')}</p>
        <p className="mt-2 font-tight text-2xl font-bold leading-tight tracking-tight">{p.caption}</p>
        <ul className="mt-auto grid grid-cols-3 gap-2 pt-6">
          {story.photos.map((t, k) =>
          <li key={t.src}>
              <button type="button" onClick={() => setI(k)} aria-label={t.caption} aria-pressed={k === i} className={`block overflow-hidden rounded-[10px] ring-offset-2 transition-[box-shadow,opacity] duration-150 ${k === i ? 'ring-[3px] ring-crier' : 'opacity-60 hover:opacity-100'}`}>
                <img src={t.src} alt="" className="aspect-square w-full object-cover" />
              </button>
            </li>
          )}
        </ul>
      </div>
    </section>);

}