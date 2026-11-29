import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** The place names, stacked and huge, each tagged with its role in the story. */
export function MapBigPlace({ story }: TemplateProps) {
  return (
    <section className="w-full bg-white px-6 py-16 text-ink md:px-14 md:py-20">
      <ol>
        {story.places.map((p, i) =>
        <li key={p.name} className="flex flex-wrap items-baseline gap-x-6 border-b-2 border-ink py-3">
            <span className="font-mono text-xs text-crier">{String(i + 1).padStart(2, '0')}</span>
            <span className={`font-anton text-6xl uppercase leading-none md:text-[110px] ${i % 2 ? 'text-crier' : ''}`}>{p.name}</span>
            <span className="ml-auto max-w-[260px] text-right text-sm text-stone">{p.note}</span>
          </li>
        )}
      </ol>
      <p className="mt-6 font-mono text-[11px] text-stone">{story.routeNote}</p>
    </section>);

}