import React, { useState } from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Tap a pin; a card opens right on the map. */
export function MapPinCards({ story }: TemplateProps) {
  const [i, setI] = useState<number | null>(0);
  return (
    <section className="w-full bg-crierlight px-6 py-16 md:px-14 md:py-20">
      <div className="relative h-[480px] overflow-hidden rounded-[24px] bg-white">
        <div className="absolute inset-0 grid grid-cols-12 grid-rows-8 opacity-60" aria-hidden>{Array.from({ length: 96 }).map((_, k) => <span key={k} className="border-[0.5px] border-crierlight" />)}</div>
        {story.places.map((p, k) =>
        <div key={p.name} className="absolute" style={{ left: `${p.x}%`, top: `${p.y}%` }}>
            <button type="button" onClick={() => setI(i === k ? null : k)} aria-expanded={i === k} aria-label={p.name} className={`-translate-x-1/2 -translate-y-full rounded-full rounded-bl-none px-3 py-1.5 font-mono text-xs transition-colors duration-150 ${i === k ? 'bg-tc-sun text-ink' : 'bg-crier text-white'}`}>{k + 1}</button>
            {i === k &&
          <div className={`absolute top-2 z-10 w-56 rounded-[16px] bg-ink p-4 text-white shadow-xl ${p.x > 60 ? 'right-0' : 'left-0'}`}>
                <p className="font-tight font-bold">{p.name}</p>
                <p className="mt-1 text-sm text-bone/75">{p.note}</p>
              </div>
          }
          </div>
        )}
      </div>
      <p className="mt-3 font-mono text-[11px] text-stone">{story.routeNote}</p>
    </section>);

}