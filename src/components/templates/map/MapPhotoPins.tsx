import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Photo thumbnails act as the pins. */
export function MapPhotoPins({ story }: TemplateProps) {
  return (
    <section className="w-full bg-crier px-6 py-16 md:px-14 md:py-20">
      <div className="relative h-[500px] rounded-[24px] bg-crierdeep">
        {story.places.map((p, i) =>
        <figure key={p.name} className="absolute w-28 -translate-x-1/2 -translate-y-1/2 text-center" style={{ left: `calc(3rem + ${p.x}% * 0.85)`, top: `calc(3rem + ${p.y}% * 0.75)` }}>
            <img src={story.photos[i % story.photos.length].src} alt="" className="mx-auto h-20 w-20 rounded-full border-4 border-white object-cover shadow-lg" />
            <figcaption className="mt-1 rounded-full bg-white px-2 py-0.5 text-xs font-semibold text-ink">{p.name}</figcaption>
          </figure>
        )}
      </div>
      <p className="mt-3 font-mono text-[11px] text-criersoft">{story.routeNote}</p>
    </section>);

}