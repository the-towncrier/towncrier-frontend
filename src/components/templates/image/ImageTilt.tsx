import React, { useState } from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** The card tilts gently toward your cursor. */
export function ImageTilt({ story }: TemplateProps) {
  const p = story.photos[0];
  const [t, setT] = useState({ x: 0, y: 0 });
  const move = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setT({ x: ((e.clientY - r.top) / r.height - 0.5) * -8, y: ((e.clientX - r.left) / r.width - 0.5) * 8 });
  };
  return (
    <section className="flex w-full justify-center bg-crierdeep px-6 py-20 [perspective:1200px]">
      <div onPointerMove={move} onPointerLeave={() => setT({ x: 0, y: 0 })} className="w-full max-w-3xl overflow-hidden rounded-[28px] bg-white shadow-[0_40px_80px_rgba(0,0,0,0.4)] transition-transform duration-150 ease-out" style={{ transform: `rotateX(${t.x}deg) rotateY(${t.y}deg)` }}>
        <img src={p.src} alt={p.caption} className="h-[440px] w-full object-cover" />
        <p className="p-5 font-tight font-bold text-ink">{p.caption}</p>
      </div>
    </section>);

}