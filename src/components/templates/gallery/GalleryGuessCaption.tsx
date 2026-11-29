import React, { useState } from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** "What's happening here?" Captions hidden until tapped. */
export function GalleryGuessCaption({ story }: TemplateProps) {
  const [open, setOpen] = useState<string[]>([]);
  return (
    <section className="w-full bg-crier px-6 py-16 md:px-14 md:py-20">
      <h2 className="font-anton text-5xl uppercase text-white md:text-6xl">What’s happening here?</h2>
      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {story.photos.map((p) => {
          const on = open.includes(p.src);
          return (
            <li key={p.src} className="overflow-hidden rounded-[22px] bg-white">
              <img src={p.src} alt={on ? p.caption : 'Mystery image'} className="h-[220px] w-full object-cover" />
              <button type="button" onClick={() => setOpen((o) => on ? o : [...o, p.src])} aria-expanded={on} className="w-full p-4 text-left">
                {on ? <span className="text-ink">{p.caption}</span> : <span className="font-tight font-bold text-crier">Tap to find out</span>}
              </button>
            </li>);

        })}
      </ul>
    </section>);

}