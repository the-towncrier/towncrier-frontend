import React, { useState } from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Tap: the present grows out of the past from a single circle. */
export function CompareCircleReveal({ story }: TemplateProps) {
  const c = story.compare;
  const [open, setOpen] = useState(false);
  return (
    <section className="w-full bg-ink px-6 py-16 md:px-14 md:py-20">
      <button type="button" onClick={() => setOpen((o) => !o)} aria-pressed={open} className="relative block h-[500px] w-full overflow-hidden rounded-[24px]">
        <img src={c.then.image} alt={c.then.caption} className="absolute inset-0 h-full w-full object-cover" />
        <img src={c.now.image} alt={c.now.caption} className="absolute inset-0 h-full w-full object-cover transition-[clip-path] duration-300 ease-out" style={{ clipPath: open ? 'circle(75% at 50% 50%)' : 'circle(9% at 50% 50%)' }} />
        <span className="absolute left-6 top-6 font-anton text-7xl text-white [text-shadow:0_4px_20px_rgba(0,0,0,0.5)]">{open ? c.now.year : c.then.year}</span>
        <span className="absolute bottom-6 left-1/2 -translate-x-1/2 rounded-full bg-crier px-5 py-2.5 font-tight text-sm font-bold text-white">{open ? 'Back to the past' : 'Open the present'}</span>
      </button>
    </section>);

}