import React, { useState } from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Numbered doors; open each to find a fact inside. */
export function FactsAdvent({ story }: TemplateProps) {
  const [open, setOpen] = useState<number[]>([]);
  return (
    <section className="w-full bg-crierdeep px-6 py-16 md:px-14 md:py-20">
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {story.facts.map((f, i) => {
          const on = open.includes(i);
          return (
            <li key={f.hook} className="relative h-[200px] overflow-hidden rounded-[18px] bg-white p-5 [perspective:900px]">
              <p className="font-tight font-bold text-ink">{f.hook}</p>
              <p className="mt-2 text-sm text-ink/75">{f.reveal}</p>
              <button type="button" onClick={() => setOpen((o) => on ? o : [...o, i])} aria-expanded={on} aria-label={`Open door ${i + 1}`} className="absolute inset-0 flex origin-left items-center justify-center rounded-[18px] border-4 border-crierdeep bg-crier font-anton text-6xl text-tc-sun transition-transform duration-300 ease-out" style={{ transform: on ? 'rotateY(-100deg)' : 'rotateY(0deg)' }}>{i + 1}</button>
            </li>);

        })}
      </ul>
    </section>);

}