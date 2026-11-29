import React, { useState } from 'react';
import { TemplateProps } from '../../../types/aiStory';

const SPOTS = [
{ x: 22, y: 30 },
{ x: 68, y: 26 },
{ x: 45, y: 62 },
{ x: 80, y: 70 },
{ x: 15, y: 75 }];


/** Numbered spots on an image; each opens a fact. */
export function ImageHotspots({ story }: TemplateProps) {
  const [open, setOpen] = useState(0);
  const facts = story.facts.slice(0, SPOTS.length);
  return (
    <section className="grid w-full gap-8 bg-crierlight px-6 py-16 md:grid-cols-12 md:px-14 md:py-20">
      <div className="relative h-[420px] overflow-hidden rounded-[24px] md:col-span-8 md:h-[520px]">
        <img src={story.image} alt={story.imageAlt} className="h-full w-full object-cover" />
        {facts.map((f, i) =>
        <button key={f.hook} type="button" onClick={() => setOpen(i)} aria-label={f.hook} aria-pressed={open === i} className={`absolute flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-[3px] border-white font-anton text-lg transition-[background-color,transform] duration-150 ${open === i ? 'scale-110 bg-tc-sun text-ink' : 'bg-crier text-white'}`} style={{ left: `${SPOTS[i].x}%`, top: `${SPOTS[i].y}%` }}>
            {i + 1}
          </button>
        )}
      </div>
      <div className="flex flex-col justify-center md:col-span-4">
        <p className="font-mono text-xs text-crier">Spot {open + 1} of {facts.length}</p>
        <p className="mt-3 font-tight text-3xl font-extrabold leading-tight tracking-[-0.04em] text-ink">{facts[open]?.hook}</p>
        <p className="mt-3 text-lg text-stone">{facts[open]?.reveal}</p>
      </div>
    </section>);

}