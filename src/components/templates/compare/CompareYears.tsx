import React, { useState } from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** A year dial: slide from then to now and the image cross-fades. */
export function CompareYears({ story }: TemplateProps) {
  const c = story.compare;
  const [t, setT] = useState(0);
  return (
    <section className="w-full bg-bone px-6 py-16 text-ink md:px-14 md:py-20">
      <div className="relative h-[420px] overflow-hidden rounded-[24px] md:h-[520px]">
        <img src={c.then.image} alt={c.then.caption} className="absolute inset-0 h-full w-full object-cover" />
        <img src={c.now.image} alt={c.now.caption} className="absolute inset-0 h-full w-full object-cover" style={{ opacity: t / 100 }} />
      </div>
      <div className="mt-6 flex items-center gap-6">
        <span className={`font-anton text-4xl ${t < 50 ? 'text-crier' : 'text-ink/30'}`}>{c.then.year}</span>
        <input type="range" min={0} max={100} value={t} onChange={(e) => setT(Number(e.target.value))} aria-label="Fade between then and now" className="h-2 flex-1 cursor-pointer accent-[#1f3c88]" />
        <span className={`font-anton text-4xl ${t >= 50 ? 'text-crier' : 'text-ink/30'}`}>{c.now.year}</span>
      </div>
      <p className="mt-3 text-stone">{t < 50 ? c.then.caption : c.now.caption}</p>
    </section>);

}