import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { RouteMap } from '../kit/RouteMap';

/** The whole journey on one blue chart. */
export function MapRoute({ story }: TemplateProps) {
  const places = story.places || [];
  const first = places[0]?.name;
  const last = places[places.length - 1]?.name;
  const hasDistinctStops = places.length >= 2 && first && last && first !== last;

  return (
    <section className="w-full bg-crier px-6 py-16 text-white md:px-14 md:py-20">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 className="font-anton text-6xl uppercase leading-[0.88] md:text-8xl">
          {hasDistinctStops ? 'The route' : 'The location'}
        </h2>
        <p className="font-mono text-xs text-criersoft">
          {hasDistinctStops ? `${first} → ${last}` : (first || story.place || 'Epicentre')}
        </p>
      </div>
      <RouteMap
        places={places.length > 0 ? places : [{ name: story.place || story.title, x: 50, y: 50, note: story.summary }]}
        line="#ffd23d"
        dot="#ffd23d"
        grid="#4a64ab"
        label="#ffffff"
        className="mt-10 h-[420px] md:h-[480px]"
      />
      <p className="mt-6 font-mono text-[11px] text-criersoft">
        {story.routeNote || (hasDistinctStops ? 'Historical expedition route.' : 'Documented historical setting.')}
      </p>
    </section>
  );
}