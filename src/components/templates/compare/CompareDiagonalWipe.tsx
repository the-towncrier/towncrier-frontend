import React, { useState } from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** A diagonal wipe between then and now. */
export function CompareDiagonalWipe({ story }: TemplateProps) {
  const c = story.compare;
  const [v, setV] = useState(50);
  return (
    <section className="w-full bg-crierdeep px-6 py-16 md:px-14 md:py-20">
      <div className="relative h-[500px] overflow-hidden rounded-[24px]">
        <img src={c.now.image} alt={c.now.caption} className="absolute inset-0 h-full w-full object-cover" />
        <img src={c.then.image} alt={c.then.caption} className="absolute inset-0 h-full w-full object-cover" style={{ clipPath: `polygon(0 0, ${v + 15}% 0, ${v - 15}% 100%, 0 100%)` }} />
        <span className="absolute left-5 top-5 rounded-full bg-ink/80 px-3 py-1 font-mono text-xs text-white">{c.then.year}</span>
        <span className="absolute bottom-5 right-5 rounded-full bg-crier px-3 py-1 font-mono text-xs text-white">{c.now.year}</span>
      </div>
      <input type="range" min={-15} max={115} value={v} onChange={(e) => setV(Number(e.target.value))} aria-label="Wipe between then and now" className="mt-5 w-full accent-[#ffd23d]" />
      <p className="mt-2 text-white/80">{c.subject}</p>
    </section>);

}