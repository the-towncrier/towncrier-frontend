import React, { useState } from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** A magnifying glass follows your pointer for close inspection. */
export function ImageMagnifier({ story }: TemplateProps) {
  const p = story.photos[0];
  const [pos, setPos] = useState<{x: number;y: number;} | null>(null);
  const move = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setPos({ x: (e.clientX - r.left) / r.width * 100, y: (e.clientY - r.top) / r.height * 100 });
  };
  return (
    <section className="w-full bg-white px-6 py-16 md:px-14 md:py-20">
      <div onPointerMove={move} onPointerLeave={() => setPos(null)} className="relative h-[520px] cursor-none touch-none overflow-hidden rounded-[24px]">
        <img src={p.src} alt={p.caption} className="h-full w-full object-cover" />
        {pos && <span className="pointer-events-none absolute h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-white shadow-[0_10px_30px_rgba(0,0,0,0.4)]" style={{ left: `${pos.x}%`, top: `${pos.y}%`, backgroundImage: `url(${p.src})`, backgroundSize: '300%', backgroundPosition: `${pos.x}% ${pos.y}%` }} />}
      </div>
      <p className="mt-4 flex justify-between text-stone"><span>{p.caption}</span><span className="font-mono text-xs">Hover to magnify</span></p>
    </section>);

}