import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { TemplateProps } from '../../../types/aiStory';
import { EASE_OUT } from '../../../utils/motion';

/** Sealed envelopes; open one to read the secret inside. */
export function FactsEnvelope({ story }: TemplateProps) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section className="w-full bg-crierlight px-6 py-16 md:px-14 md:py-20">
      <h2 className="font-anton text-5xl uppercase leading-none text-ink md:text-7xl">Classified facts</h2>
      <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-[repeat(auto-fit,minmax(220px,1fr))]">
        {story.facts.map((f, i) => {
          const on = open === i;
          return (
            <li key={f.hook}>
              <button type="button" onClick={() => setOpen(on ? null : i)} aria-expanded={on} className="relative block h-[240px] w-full overflow-hidden rounded-[12px] bg-white text-left shadow-[0_14px_28px_rgba(0,0,0,0.15)]">
                <motion.span animate={{ rotateX: on ? 180 : 0 }} transition={{ duration: 0.25, ease: EASE_OUT }} className="absolute inset-x-0 top-0 z-10 h-1/2 origin-top bg-crier [clip-path:polygon(0_0,100%_0,50%_100%)]" />
                <span className="absolute inset-x-0 bottom-0 p-5">
                  {on ? <><span className="block font-tight font-bold text-ink">{f.hook}</span><span className="mt-1 block text-sm text-ink/75">{f.reveal}</span></> : <span className="font-mono text-xs text-crier">FILE {String(i + 1).padStart(2, '0')} · TAP TO OPEN</span>}
                </span>
              </button>
            </li>);

        })}
      </ul>
    </section>);

}