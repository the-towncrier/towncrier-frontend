import React, { useState } from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Scratch cards: tap the silver panel to scratch off the answer. */
export function FactsScratch({ story }: TemplateProps) {
  const [scratched, setScratched] = useState<number[]>([]);
  return (
    <section className="w-full bg-crier px-6 py-16 text-white md:px-14 md:py-20">
      <h2 className="font-anton text-5xl uppercase leading-none md:text-7xl">Scratch &amp; learn</h2>
      <ul className="mt-10 grid gap-4 md:grid-cols-2">
        {story.facts.slice(0, 4).map((f, i) => {
          const on = scratched.includes(i);
          return (
            <li key={f.hook} className="rounded-[22px] bg-white p-6 text-ink">
              <p className="font-tight text-xl font-bold">{f.hook}</p>
              <button type="button" onClick={() => setScratched((s) => on ? s : [...s, i])} aria-pressed={on} className="relative mt-4 block w-full overflow-hidden rounded-[12px] bg-crierlight p-4 text-left">
                <span className={on ? '' : 'invisible'}>{f.reveal}</span>
                <span className={`absolute inset-0 flex items-center justify-center bg-[#c9cfdb] font-mono text-xs text-ink/70 transition-opacity duration-300 ${on ? 'pointer-events-none opacity-0' : 'opacity-100'}`}>TAP TO SCRATCH</span>
              </button>
            </li>);

        })}
      </ul>
    </section>);

}