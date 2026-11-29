import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { RouteMap } from '../kit/RouteMap';

/** A map with a yellow legend panel, like a printed guide. */
export function MapLegend({ story }: TemplateProps) {
  return (
    <section className="grid w-full md:grid-cols-[1fr_340px]">
      <div className="bg-crier p-6 md:p-10">
        <RouteMap places={story.places} line="#ffffff" dot="#ffd23d" grid="#4a64ab" label="#ffffff" className="h-[420px] md:h-[500px]" />
      </div>
      <aside className="bg-crierlight p-6 text-ink md:p-8">
        <p className="font-anton text-3xl uppercase">Legend</p>
        <ol className="mt-5 space-y-4">
          {story.places.map((p, i) =>
          <li key={p.name} className="flex gap-3">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-crier font-mono text-xs text-white">{i + 1}</span>
              <span><span className="block font-tight font-bold">{p.name}</span><span className="text-sm">{p.note}</span></span>
            </li>
          )}
        </ol>
        <p className="mt-6 border-t border-ink/20 pt-3 font-mono text-[10px]">{story.routeNote}</p>
      </aside>
    </section>);

}