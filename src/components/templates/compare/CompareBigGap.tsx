import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** The number of years between sits huge across both images. */
export function CompareBigGap({ story }: TemplateProps) {
  const c = story.compare;
  const a = parseInt(c.then.year.replace(/[^\d]/g, ''), 10);
  const b = parseInt(c.now.year.replace(/[^\d]/g, ''), 10);
  const gap = Number.isFinite(a) && Number.isFinite(b) ? Math.abs(b - a) : null;
  return (
    <section className="relative w-full overflow-hidden bg-crier">
      <div className="grid md:grid-cols-2">
        <img src={c.then.image} alt={c.then.caption} className="h-[300px] w-full object-cover grayscale md:h-[520px]" />
        <img src={c.now.image} alt={c.now.caption} className="h-[300px] w-full object-cover md:h-[520px]" />
      </div>
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center bg-crierdeep/40 text-center text-white">
        <p className="font-anton text-[30vw] leading-[0.8] md:text-[260px]">{gap ?? '…'}</p>
        <p className="font-serif text-3xl italic">years apart</p>
      </div>
    </section>);

}