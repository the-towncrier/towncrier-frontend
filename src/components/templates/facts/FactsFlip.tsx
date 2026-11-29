import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { TemplateProps } from '../../../types/aiStory';
import { EASE_OUT } from '../../../utils/motion';

/** Hook on the front, reveal on the back. Tap to flip. */
export function FactsFlip({ story }: TemplateProps) {
  const [flipped, setFlipped] = useState<number[]>([]);
  const facts = story.facts.slice(0, 4);
  return (
    <section className="w-full bg-crier px-6 py-16 text-white md:px-14 md:py-20">
      <h2 className="font-anton text-6xl uppercase leading-none md:text-8xl">Flip it.</h2>
      <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {facts.map((f, i) => {
          const on = flipped.includes(i);
          return (
            <li key={f.hook} className="h-[300px] [perspective:1200px]">
              <motion.button type="button" aria-pressed={on} onClick={() => setFlipped((v) => on ? v.filter((x) => x !== i) : [...v, i])} animate={{ rotateY: on ? 180 : 0 }} transition={{ duration: 0.3, ease: EASE_OUT }} className="relative h-full w-full text-left [transform-style:preserve-3d]">
                <span className="absolute inset-0 flex flex-col rounded-[24px] bg-white p-6 text-ink [backface-visibility:hidden]">
                  <span className="font-mono text-xs text-crier">0{i + 1}</span>
                  <span className="mt-4 font-tight text-2xl font-bold leading-tight tracking-tight">{f.hook}</span>
                  <span className="mt-auto font-mono text-xs text-stone">Tap to flip</span>
                </span>
                <span className="absolute inset-0 flex flex-col rounded-[24px] bg-criersoft p-6 text-ink [backface-visibility:hidden] [transform:rotateY(180deg)]">
                  <span className="font-anton text-3xl uppercase">Wait, what?</span>
                  <span className="mt-4 text-lg font-medium leading-snug">{f.reveal}</span>
                </span>
              </motion.button>
            </li>);

        })}
      </ul>
    </section>);

}