import React, { useState } from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** The image is dark; move your cursor (or finger) to light it up. */
export function ImageSpotlightReveal({ story }: TemplateProps) {
  const p = story.photos[0];
  const [pos, setPos] = useState({ x: 50, y: 50 });
  const move = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setPos({ x: (e.clientX - r.left) / r.width * 100, y: (e.clientY - r.top) / r.height * 100 });
  };
  return (
    <section className="w-full bg-ink px-6 py-16 md:px-14 md:py-20">
      <div onPointerMove={move} className="relative h-[520px] cursor-crosshair touch-none overflow-hidden rounded-[24px] bg-black">
        <img src={p.src} alt={p.caption} className="absolute inset-0 h-full w-full object-cover opacity-15" />
        <img src={p.src} alt="" className="absolute inset-0 h-full w-full object-cover" style={{ clipPath: `circle(120px at ${pos.x}% ${pos.y}%)` }} />
        <p className="absolute left-5 top-5 font-mono text-xs text-criersoft">Move to explore</p>
      </div>
      <p className="mt-4 text-bone/70">{p.caption}</p>
    </section>);

}