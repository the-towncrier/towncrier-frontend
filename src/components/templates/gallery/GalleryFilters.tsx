import React, { useState } from 'react';
import { TemplateProps } from '../../../types/aiStory';

type Look = 'colour' | 'archive' | 'blue';

/** One grid, three looks: full colour, archive sepia, brand blue. */
export function GalleryFilters({ story }: TemplateProps) {
  const [look, setLook] = useState<Look>('colour');
  const cls: Record<Look, string> = { colour: '', archive: 'sepia contrast-[0.9]', blue: 'grayscale mix-blend-luminosity' };
  return (
    <section className="w-full bg-white px-6 py-16 md:px-14 md:py-20">
      <div role="radiogroup" aria-label="Photo look" className="inline-flex rounded-full bg-crierlight p-1">
        {(['colour', 'archive', 'blue'] as Look[]).map((l) => <button key={l} type="button" role="radio" aria-checked={look === l} onClick={() => setLook(l)} className={`h-10 rounded-full px-5 text-sm font-bold capitalize transition-colors duration-150 ${look === l ? 'bg-crier text-white' : 'text-crier'}`}>{l}</button>)}
      </div>
      <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {story.photos.map((p) =>
        <li key={p.src} className={`overflow-hidden rounded-[18px] ${look === 'blue' ? 'bg-crier' : ''}`}>
            <img src={p.src} alt={p.caption} className={`aspect-[4/3] w-full object-cover transition-[filter] duration-200 ${cls[look]}`} />
          </li>
        )}
      </ul>
    </section>);

}