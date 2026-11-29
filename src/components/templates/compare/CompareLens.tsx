import React, { useRef, useState } from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Move your cursor: a circular lens shows the past inside the present. */
export function CompareLens({ story }: TemplateProps) {
  const c = story.compare;
  const ref = useRef<HTMLDivElement>(null);
  const [pt, setPt] = useState({ x: 50, y: 50 });
  const move = (clientX: number, clientY: number) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    setPt({ x: (clientX - r.left) / r.width * 100, y: (clientY - r.top) / r.height * 100 });
  };
  return (
    <section className="w-full bg-crierdeep px-6 py-16 text-white md:px-14 md:py-20">
      <h2 className="font-anton text-6xl uppercase leading-none md:text-8xl">Look <span className="text-criersoft">closer.</span></h2>
      <p className="mt-3 text-white/70">Move over the photo to see {c.then.year} through {c.now.year}.</p>
      <div ref={ref} onMouseMove={(e) => move(e.clientX, e.clientY)} onTouchMove={(e) => move(e.touches[0].clientX, e.touches[0].clientY)} className="relative mt-8 h-[440px] cursor-none overflow-hidden rounded-[24px] md:h-[540px]">
        <img src={c.now.image} alt={c.now.caption} className="absolute inset-0 h-full w-full object-cover" />
        <img src={c.then.image} alt={c.then.caption} className="absolute inset-0 h-full w-full object-cover" style={{ clipPath: `circle(130px at ${pt.x}% ${pt.y}%)` }} />
        <span className="pointer-events-none absolute h-[260px] w-[260px] -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-white shadow-[0_0_0_9999px_rgba(22,41,107,0.15)]" style={{ left: `${pt.x}%`, top: `${pt.y}%` }} />
      </div>
    </section>);

}