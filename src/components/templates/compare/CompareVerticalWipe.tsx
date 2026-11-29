import React, { useState } from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Drag up and down: past on top, present below. */
export function CompareVerticalWipe({ story }: TemplateProps) {
  const c = story.compare;
  const [pos, setPos] = useState(50);
  return (
    <section className="w-full bg-crierdeep px-6 py-16 text-white md:px-14 md:py-20">
      <h2 className="font-tight text-4xl font-extrabold tracking-[-0.05em]">{c.subject}</h2>
      <div className="relative mx-auto mt-8 h-[520px] max-w-3xl overflow-hidden rounded-[24px]">
        <img src={c.now.image} alt={c.now.caption} className="absolute inset-0 h-full w-full object-cover" />
        <img src={c.then.image} alt={c.then.caption} className="absolute inset-0 h-full w-full object-cover" style={{ clipPath: `inset(0 0 ${100 - pos}% 0)` }} />
        <div className="pointer-events-none absolute inset-x-0 h-1 bg-white" style={{ top: `${pos}%` }} />
        <span className="absolute left-4 top-4 bg-ink/80 px-3 py-1 font-mono text-xs">{c.then.year}</span>
        <span className="absolute bottom-4 left-4 bg-crier px-3 py-1 font-mono text-xs">{c.now.year}</span>
        <input type="range" min={0} max={100} value={pos} onChange={(e) => setPos(Number(e.target.value))} aria-label="Compare then and now" className="absolute inset-0 h-full w-full cursor-ns-resize opacity-0" style={{ writingMode: 'vertical-lr' }} />
      </div>
    </section>);

}