import React, { useState } from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Hover a narrow strip and it widens to show the full image. */
export function GalleryFeatureStrip({ story }: TemplateProps) {
  const [i, setI] = useState(0);
  return (
    <section className="w-full bg-ink px-6 py-16 md:px-14 md:py-20">
      <div className="flex h-[480px] gap-2">
        {story.photos.map((p, k) =>
        <button key={p.src} type="button" onMouseEnter={() => setI(k)} onFocus={() => setI(k)} onClick={() => setI(k)} aria-label={p.caption} aria-pressed={k === i} className="relative overflow-hidden rounded-[18px] transition-[flex-grow] duration-300 ease-out" style={{ flexGrow: k === i ? 6 : 1, flexBasis: 0 }}>
            <img src={p.src} alt="" className="absolute inset-0 h-full w-full object-cover" />
            {k === i && <span className="absolute bottom-4 left-4 right-4 rounded-[12px] bg-white p-3 text-left text-sm text-ink">{p.caption}</span>}
          </button>
        )}
      </div>
    </section>);

}