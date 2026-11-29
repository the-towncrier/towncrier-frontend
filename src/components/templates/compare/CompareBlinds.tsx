import React, { useState } from 'react';
import { TemplateProps } from '../../../types/aiStory';

const STRIPS = 8;

/** Venetian blinds: each strip turns from then to now. */
export function CompareBlinds({ story }: TemplateProps) {
  const c = story.compare;
  const [now, setNow] = useState(false);
  return (
    <section className="w-full bg-crier px-6 py-16 text-white md:px-14 md:py-20">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="font-anton text-5xl uppercase leading-none md:text-7xl">{now ? c.now.year : c.then.year}</h2>
        <button type="button" onClick={() => setNow((v) => !v)} className="h-12 rounded-full bg-white px-6 font-tight font-bold text-crier">Turn the blinds</button>
      </div>
      <div className="relative mt-8 h-[460px] overflow-hidden rounded-[20px]">
        <img src={c.then.image} alt={c.then.caption} className="absolute inset-0 h-full w-full object-cover" />
        {Array.from({ length: STRIPS }).map((_, i) =>
        <div key={i} className="absolute inset-x-0 overflow-hidden transition-[clip-path] duration-300 ease-out" style={{ top: 0, bottom: 0, clipPath: `inset(${i / STRIPS * 100}% 0 ${100 - (i + (now ? 1 : 0)) / STRIPS * 100}% 0)`, transitionDelay: `${i * 25}ms` }}>
            <img src={c.now.image} alt="" className="h-full w-full object-cover" />
          </div>
        )}
      </div>
      <p className="mt-3 text-white/80">{now ? c.now.caption : c.then.caption}</p>
    </section>);

}