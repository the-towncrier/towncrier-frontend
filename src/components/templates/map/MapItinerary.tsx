import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** A vertical itinerary with a dashed path between stops. */
export function MapItinerary({ story }: TemplateProps) {
  return (
    <section className="w-full bg-paperwhite px-6 py-16 text-ink md:px-14 md:py-20">
      <div className="mx-auto max-w-2xl">
        <h2 className="font-anton text-5xl uppercase leading-none text-crier md:text-7xl">The way there</h2>
        <ol className="relative mt-10 border-l-[3px] border-dashed border-crier pl-8">
          {story.places.map((p, i) =>
          <li key={p.name} className="relative pb-10 last:pb-0">
              <span className={`absolute -left-[46px] top-0 flex h-8 w-8 items-center justify-center rounded-full font-mono text-xs ${i === 0 || i === story.places.length - 1 ? 'bg-crier text-white' : 'border-[3px] border-crier bg-white text-crier'}`}>{i + 1}</span>
              <p className="font-tight text-2xl font-bold">{p.name}</p>
              <p className="text-stone">{p.note}</p>
            </li>
          )}
        </ol>
      </div>
    </section>);

}