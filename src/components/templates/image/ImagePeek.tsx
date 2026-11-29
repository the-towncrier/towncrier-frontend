import React, { useState } from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Hidden behind a blue panel; slide it to peek. Builds anticipation. */
export function ImagePeek({ story }: TemplateProps) {
  const p = story.photos[0];
  const [v, setV] = useState(15);
  return (
    <section className="w-full bg-white px-6 py-16 md:px-14 md:py-20">
      <div className="relative h-[500px] overflow-hidden rounded-[24px]">
        <img src={p.src} alt={p.caption} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-y-0 right-0 flex items-center justify-center bg-crier" style={{ width: `${100 - v}%` }}>
          {v < 60 && <p className="font-anton text-4xl uppercase text-white md:text-6xl">Take a peek</p>}
        </div>
      </div>
      <label className="mt-5 flex items-center gap-4">
        <span className="font-mono text-xs text-stone">Reveal</span>
        <input type="range" min={0} max={100} value={v} onChange={(e) => setV(Number(e.target.value))} className="flex-1 accent-[#1f3c88]" />
      </label>
      <p className="mt-3 text-stone">{v > 80 ? p.caption : '\u00a0'}</p>
    </section>);

}