import React, { useState } from 'react';
import { TemplateProps } from '../../../types/aiStory';

const CROPS = [
{ x: 20, y: 30, label: 'Look left' },
{ x: 50, y: 50, label: 'The centre' },
{ x: 80, y: 65, label: 'Lower right' }];


/** The whole image, plus three zoomed details to study. */
export function ImageDetailCrops({ story }: TemplateProps) {
  const p = story.photos[0];
  const [i, setI] = useState(1);
  return (
    <section className="grid w-full gap-6 bg-ink px-6 py-16 text-bone md:grid-cols-12 md:px-14 md:py-20">
      <div className="relative md:col-span-8">
        <img src={p.src} alt={p.caption} className="h-[480px] w-full rounded-[20px] object-cover" />
        <span className="pointer-events-none absolute h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-tc-sun" style={{ left: `${CROPS[i].x}%`, top: `${CROPS[i].y}%` }} />
      </div>
      <ul className="grid grid-cols-3 gap-3 md:col-span-4 md:grid-cols-1">
        {CROPS.map((c, k) =>
        <li key={c.label}>
            <button type="button" onClick={() => setI(k)} aria-pressed={k === i} className={`flex w-full items-center gap-3 rounded-[16px] p-2 text-left transition-colors duration-150 ${k === i ? 'bg-crier' : 'bg-char hover:bg-line'}`}>
              <span className="h-16 w-16 shrink-0 rounded-[10px] bg-cover" style={{ backgroundImage: `url(${p.src})`, backgroundSize: '400%', backgroundPosition: `${c.x}% ${c.y}%` }} />
              <span className="hidden font-tight font-bold md:block">{c.label}</span>
            </button>
          </li>
        )}
      </ul>
      <p className="text-bone/70 md:col-span-12">{p.caption}</p>
    </section>);

}