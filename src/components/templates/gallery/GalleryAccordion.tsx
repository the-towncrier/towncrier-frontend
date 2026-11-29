import React, { useState } from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Slim vertical panels; hover or focus one and it opens wide. */
export function GalleryAccordion({ story }: TemplateProps) {
  const [open, setOpen] = useState(0);
  return (
    <section className="w-full bg-crierdeep px-6 py-16 text-white md:px-14 md:py-20">
      <h2 className="font-tight text-4xl font-extrabold tracking-[-0.05em] md:text-5xl">Six frames, one journey</h2>
      <div className="mt-10 flex h-[460px] gap-2">
        {story.photos.map((p, i) => {
          const on = i === open;
          return (
            <button
              key={p.src}
              type="button"
              onMouseEnter={() => setOpen(i)}
              onFocus={() => setOpen(i)}
              onClick={() => setOpen(i)}
              aria-expanded={on}
              className="relative overflow-hidden rounded-[22px] transition-[flex-grow] duration-300 ease-out"
              style={{ flexGrow: on ? 6 : 1, flexBasis: 0 }}>
              
              <img src={p.src} alt={p.caption} className="absolute inset-0 h-full w-full object-cover" />
              <span className={`absolute inset-0 transition-colors duration-300 ${on ? 'bg-transparent' : 'bg-crierdeep/60'}`} />
              <span className="absolute bottom-4 left-4 font-anton text-3xl">{String(i + 1).padStart(2, '0')}</span>
              {on && <span className="absolute bottom-5 left-16 right-4 truncate text-left font-tight text-base font-semibold">{p.caption}</span>}
            </button>);

        })}
      </div>
    </section>);

}