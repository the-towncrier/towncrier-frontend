import React, { useState } from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { RouteMap } from '../kit/RouteMap';

/** Tabs for each place; the map highlights the chosen one. */
export function MapTabs({ story }: TemplateProps) {
  const [i, setI] = useState(0);
  const p = story.places[i];
  return (
    <section className="w-full bg-white px-6 py-16 text-ink md:px-14 md:py-20">
      <div role="tablist" aria-label="Places" className="flex flex-wrap gap-2">
        {story.places.map((x, k) =>
        <button key={x.name} type="button" role="tab" aria-selected={k === i} onClick={() => setI(k)} className={`rounded-full px-5 py-2.5 font-tight font-bold transition-colors duration-150 ${k === i ? 'bg-crier text-white' : 'bg-crierlight text-crier hover:bg-criersoft'}`}>{x.name}</button>
        )}
      </div>
      <div role="tabpanel" className="mt-6 grid gap-6 md:grid-cols-12">
        <div className="rounded-[24px] bg-crierlight p-4 md:col-span-8">
          <RouteMap places={story.places} active={i} onPick={setI} className="h-[360px]" />
        </div>
        <div className="flex flex-col justify-end md:col-span-4">
          <p className="font-anton text-6xl uppercase leading-none text-crier">{p.name}</p>
          <p className="mt-3 text-lg text-stone">{p.note}</p>
        </div>
      </div>
    </section>);

}