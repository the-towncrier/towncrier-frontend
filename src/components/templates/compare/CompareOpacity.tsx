import React, { useState } from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Fade one image into the other with a slider, like a ghost overlay. */
export function CompareOpacity({ story }: TemplateProps) {
  const c = story.compare;
  const [v, setV] = useState(50);
  return (
    <section className="w-full bg-white px-6 py-16 text-ink md:px-14 md:py-20">
      <div className="relative h-[500px] overflow-hidden rounded-[24px]">
        <img src={c.then.image} alt={c.then.caption} className="absolute inset-0 h-full w-full object-cover" />
        <img src={c.now.image} alt={c.now.caption} className="absolute inset-0 h-full w-full object-cover" style={{ opacity: v / 100 }} />
      </div>
      <div className="mt-5 flex items-center gap-4">
        <span className="font-anton text-2xl text-stone">{c.then.year}</span>
        <input type="range" min={0} max={100} value={v} onChange={(e) => setV(Number(e.target.value))} aria-label="Blend then and now" className="flex-1 accent-[#1f3c88]" />
        <span className="font-anton text-2xl text-crier">{c.now.year}</span>
      </div>
    </section>);

}