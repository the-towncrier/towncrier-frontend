import React, { useState } from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** A photographer's contact sheet with a grease-pencil circle on the pick. */
export function GalleryContactSheet({ story }: TemplateProps) {
  const [pick, setPick] = useState(0);
  return (
    <section className="w-full bg-ink px-6 py-16 text-bone md:px-14 md:py-20">
      <div className="flex items-center justify-between font-mono text-xs text-bone/50">
        <span>TOWNCRIER 400 · ROLL {story.year}</span>
        <span>Tap to mark the pick</span>
      </div>
      <ul className="mt-6 grid grid-cols-2 gap-4 bg-char p-4 md:grid-cols-3">
        {story.photos.map((p, i) =>
        <li key={p.src} className="relative">
            <button type="button" onClick={() => setPick(i)} className="block w-full" aria-pressed={pick === i}>
              <img src={p.src} alt={p.caption} className="bw aspect-[3/2] w-full object-cover" />
              <span className="mt-1 flex justify-between font-mono text-[10px] text-tc-sun"><span>{i * 2 + 1}</span><span>▸ {i * 2 + 1}A</span></span>
            </button>
            {pick === i &&
          <svg viewBox="0 0 100 70" preserveAspectRatio="none" className="pointer-events-none absolute -inset-2 h-[calc(100%+16px)] w-[calc(100%+16px)]" aria-hidden>
                <path d="M8 12 C 30 0, 80 2, 94 16 C 102 34, 96 58, 70 64 C 40 70, 6 62, 4 38 C 3 24, 10 14, 22 10" fill="none" stroke="#ff4b2b" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
          }
          </li>
        )}
      </ul>
      <p className="mt-6 font-marker text-2xl text-tc-tomato">{story.photos[pick].caption}</p>
    </section>);

}