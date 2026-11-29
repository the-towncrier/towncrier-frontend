import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Typographic location card: the coordinates are the image. */
export function MapCoordinates({ story }: TemplateProps) {
  const [lat = '6.52° N', lon = '3.37° E'] = String(story.coords || '6.52° N, 3.37° E').split(',').map((s) => String(s || '').trim());
  return (
    <section className="w-full bg-crierdeep px-6 py-16 text-white md:px-14 md:py-24">
      <p className="font-mono text-xs text-criersoft">You are here · {story.place}</p>
      <div className="mt-8 grid gap-2 border-y border-white/20 py-6 md:grid-cols-2 md:gap-10">
        <p className="font-anton text-7xl leading-none md:text-[140px]">{lat}</p>
        <p className="font-anton text-7xl leading-none text-criersoft md:text-[140px]">{lon}</p>
      </div>
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {story.places.slice(0, 3).map((p) =>
        <div key={p.name}>
            <p className="font-tight text-xl font-bold">{p.name}</p>
            <p className="mt-1 text-sm text-white/65">{p.note}</p>
          </div>
        )}
      </div>
    </section>);

}