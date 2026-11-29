import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** A hand-drawn treasure map: dashed trail, X marks the last stop. */
export function MapTreasure({ story }: TemplateProps) {
  const pl = story.places;
  const last = pl[pl.length - 1];
  const d = pl.map((p, i) => `${i ? 'L' : 'M'} ${p.x} ${p.y}`).join(' ');
  return (
    <section className="w-full bg-crier px-6 py-16 md:px-14 md:py-20">
      <div className="relative mx-auto h-[480px] max-w-5xl rounded-[12px] border-[6px] border-crier bg-white">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-6 h-[calc(100%-3rem)] w-[calc(100%-3rem)]" aria-hidden>
          <path d={d} fill="none" stroke="#3a1f0e" strokeWidth="2" strokeDasharray="6 5" vectorEffect="non-scaling-stroke" />
        </svg>
        {pl.map((p, i) =>
        <div key={p.name} className="absolute -translate-x-1/2 -translate-y-1/2 text-center" style={{ left: `calc(1.5rem + ${p.x}% * 0.9)`, top: `calc(1.5rem + ${p.y}% * 0.86)` }}>
            {i === pl.length - 1 ? <span className="block font-marker text-4xl leading-none text-tc-tomato">X</span> : <span className="mx-auto block h-3 w-3 rounded-full border-2 border-crier bg-white" />}
            <span className="mt-1 block whitespace-nowrap font-marker text-sm text-crier">{p.name}</span>
          </div>
        )}
        <p className="absolute bottom-3 right-4 font-marker text-lg text-crier">The prize: {last?.name}</p>
      </div>
    </section>);

}