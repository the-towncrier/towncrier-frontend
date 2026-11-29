import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** One photo card per place. Good when places matter more than routes. */
export function MapPlaceCards({ story }: TemplateProps) {
  return (
    <section className="w-full bg-crier px-6 py-16 md:px-14 md:py-20">
      <h2 className="font-anton text-6xl uppercase leading-none text-white md:text-8xl">The places</h2>
      <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-[repeat(auto-fit,minmax(220px,1fr))]">
        {story.places.map((p, i) =>
        <li key={p.name} className="flex flex-col overflow-hidden rounded-[22px] bg-white">
            <img src={story.photos[i % story.photos.length].src} alt="" className="h-[160px] w-full object-cover" />
            <div className="flex flex-1 flex-col p-5">
              <p className="font-mono text-xs text-crier">{String(i + 1).padStart(2, '0')}</p>
              <p className="mt-1 font-tight text-2xl font-bold text-ink">{p.name}</p>
              <p className="mt-1 text-sm text-stone">{p.note}</p>
            </div>
          </li>
        )}
      </ul>
    </section>);

}