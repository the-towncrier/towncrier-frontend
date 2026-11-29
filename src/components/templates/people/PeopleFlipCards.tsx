import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { TemplateProps } from '../../../types/aiStory';
import { PersonAvatar } from '../kit/PersonAvatar';
import { EASE_OUT } from '../../../utils/motion';

/** Portrait on the front; flip for why they matter. */
export function PeopleFlipCards({ story }: TemplateProps) {
  const [flipped, setFlipped] = useState<string[]>([]);
  return (
    <section className="w-full bg-crierdeep px-6 py-16 md:px-14 md:py-20">
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-[repeat(auto-fit,minmax(220px,1fr))]">
        {story.people.map((p) => {
          const on = flipped.includes(p.name);
          return (
            <li key={p.name} className="h-[320px] [perspective:1200px]">
              <motion.button type="button" onClick={() => setFlipped((f) => on ? f.filter((x) => x !== p.name) : [...f, p.name])} animate={{ rotateY: on ? 180 : 0 }} transition={{ duration: 0.3, ease: EASE_OUT }} className="relative h-full w-full text-left [transform-style:preserve-3d]" aria-label={`${p.name}, flip card`}>
                <span className="absolute inset-0 flex flex-col items-center justify-center rounded-[24px] bg-white p-6 text-center [backface-visibility:hidden]">
                  <PersonAvatar person={p} className="h-28 w-28 text-3xl" />
                  <span className="mt-4 font-tight text-xl font-bold text-ink">{p.name}</span>
                  <span className="text-sm text-stone">{p.role}</span>
                </span>
                <span className="absolute inset-0 flex flex-col justify-center rounded-[24px] bg-criersoft p-6 text-ink [backface-visibility:hidden] [transform:rotateY(180deg)]">
                  <span className="font-mono text-xs text-crier">{p.name}</span>
                  <span className="mt-2 font-serif text-2xl italic leading-snug">{p.line}</span>
                </span>
              </motion.button>
            </li>);

        })}
      </ul>
    </section>);

}