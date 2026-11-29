import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { RouteMap } from '../kit/RouteMap';

/** A folded paper map: creased panels, cover flap with the title. */
export function MapFoldout({ story }: TemplateProps) {
  return (
    <section className="w-full bg-crierdeep px-6 py-16 md:px-14 md:py-20">
      <div className="relative mx-auto grid max-w-5xl overflow-hidden rounded-[6px] bg-white shadow-[0_30px_60px_rgba(0,0,0,0.4)] md:grid-cols-[220px_1fr]">
        <div className="flex flex-col justify-between bg-crier p-6 text-white">
          <p className="font-mono text-[10px] tracking-[0.2em] text-criersoft">ROAD MAP</p>
          <p className="font-anton text-4xl uppercase leading-none">{story.short}</p>
          <p className="font-mono text-[10px] text-tc-sun">Not to scale</p>
        </div>
        <div className="relative h-[420px] p-4">
          <div className="pointer-events-none absolute inset-0 grid grid-cols-3" aria-hidden>{[0, 1, 2].map((k) => <span key={k} className={`border-r border-ink/15 ${k % 2 ? 'bg-ink/[0.03]' : ''}`} />)}</div>
          <RouteMap places={story.places} line="#1f3c88" dot="#ff4b2b" grid="#d6cfbf" label="#0f131c" className="relative h-full" />
        </div>
      </div>
    </section>);

}