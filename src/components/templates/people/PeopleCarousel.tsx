import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeftIcon, ArrowRightIcon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';
import { PersonAvatar } from '../kit/PersonAvatar';
import { EASE_OUT } from '../../../utils/motion';

/** Meet them one at a time. */
export function PeopleCarousel({ story }: TemplateProps) {
  const [i, setI] = useState(0);
  const n = story.people.length;
  const p = story.people[i];
  return (
    <section className="w-full bg-crier px-6 py-16 text-white md:px-14 md:py-20">
      <AnimatePresence mode="wait">
        <motion.div key={p.name} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2, ease: EASE_OUT }} className="grid min-h-[300px] items-center gap-8 md:grid-cols-[240px_1fr]">
          <PersonAvatar person={p} className="h-48 w-48 text-6xl md:h-60 md:w-60" tone="bg-white text-crier" />
          <div>
            <p className="font-mono text-xs text-criersoft">{p.role}</p>
            <p className="mt-2 font-anton text-6xl uppercase leading-none md:text-8xl">{p.name}</p>
            <p className="mt-4 max-w-xl font-serif text-2xl italic">{p.line}</p>
          </div>
        </motion.div>
      </AnimatePresence>
      <div className="mt-8 flex items-center gap-3">
        <button type="button" onClick={() => setI((i - 1 + n) % n)} aria-label="Previous person" className="flex h-12 w-12 items-center justify-center rounded-full border border-white/40"><ArrowLeftIcon className="h-5 w-5" /></button>
        <button type="button" onClick={() => setI((i + 1) % n)} aria-label="Next person" className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-crier"><ArrowRightIcon className="h-5 w-5" /></button>
        <span className="ml-2 font-mono text-xs text-criersoft">{i + 1} / {n}</span>
      </div>
    </section>);

}