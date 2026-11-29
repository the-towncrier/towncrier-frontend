import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** A night map: dark ground, places as points of yellow light. */
export function MapNight({ story }: TemplateProps) {
  return (
    <section className="w-full bg-ink px-6 py-16 md:px-14 md:py-20">
      <div className="relative h-[460px] overflow-hidden rounded-[24px] bg-ink">
        {Array.from({ length: 60 }).map((_, k) => <span key={k} className="absolute h-px w-px bg-white/40" style={{ left: `${k * 37 % 100}%`, top: `${k * 53 % 100}%` }} aria-hidden />)}
        {story.places.map((p, i) =>
        <div key={p.name} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${p.x}%`, top: `${p.y}%` }}>
            <span className={`block rounded-full bg-tc-sun ${i === 0 ? 'h-4 w-4' : 'h-2.5 w-2.5'}`} />
            <span className="absolute left-4 top-1/2 -translate-y-1/2 whitespace-nowrap font-mono text-[11px] text-bone/80">{p.name}</span>
          </div>
        )}
      </div>
      <p className="mt-3 font-mono text-[11px] text-bone/50">{story.routeNote}</p>
    </section>);

}