import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Each stop as a postcard with a stamp. */
export function MapPostcards({ story }: TemplateProps) {
  const tilt = [-2, 1.5, -1, 2, -1.5];
  return (
    <section className="w-full bg-crierlight px-6 py-16 md:px-14 md:py-20">
      <h2 className="font-marker text-4xl text-crier">Greetings from the road</h2>
      <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {story.places.map((p, i) =>
        <li key={p.name} className="relative bg-white p-4 shadow-[0_14px_30px_rgba(31,60,136,0.18)]" style={{ transform: `rotate(${tilt[i % tilt.length]}deg)` }}>
            <div className="relative h-[170px] overflow-hidden">
              <img src={story.photos[i % story.photos.length].src} alt="" className="h-full w-full object-cover" />
              <p className="absolute bottom-2 left-3 font-anton text-4xl uppercase text-white [text-shadow:0_2px_12px_rgba(0,0,0,0.5)]">{p.name}</p>
            </div>
            <div className="mt-3 flex items-start justify-between gap-3">
              <p className="font-marker text-base leading-snug text-ink/80">{p.note}</p>
              <span className="flex h-14 w-12 shrink-0 flex-col items-center justify-center border-2 border-dashed border-crier font-mono text-[9px] text-crier">
                <span className="font-anton text-lg leading-none">{String(i + 1).padStart(2, '0')}</span>
                {story.year}
              </span>
            </div>
          </li>
        )}
      </ul>
    </section>);

}