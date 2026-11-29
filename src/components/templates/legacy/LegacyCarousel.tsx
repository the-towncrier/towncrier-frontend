import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { TemplateProps } from '../../../types/aiStory';
import { EASE_OUT } from '../../../utils/motion';

/** One legacy at a time, numbered tabs to switch. */
export function LegacyCarousel({ story }: TemplateProps) {
  const [i, setI] = useState(0);
  const l = story.legacy[i];
  return (
    <section className="w-full bg-crier px-6 py-16 text-white md:px-14 md:py-20">
      <div role="tablist" aria-label="Legacy" className="flex gap-2">
        {story.legacy.map((x, k) => <button key={x.title} type="button" role="tab" aria-selected={k === i} onClick={() => setI(k)} className={`h-12 w-12 rounded-full font-anton text-xl transition-colors duration-150 ${k === i ? 'bg-tc-sun text-ink' : 'bg-white/15 hover:bg-white/25'}`}>{k + 1}</button>)}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={l.title} role="tabpanel" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2, ease: EASE_OUT }} className="mt-10 min-h-[220px]">
          <p className="font-mono text-xs text-criersoft">{l.when}</p>
          <p className="mt-2 max-w-4xl font-anton text-5xl uppercase leading-[0.9] md:text-7xl">{l.title}</p>
          <p className="mt-4 max-w-2xl text-xl text-white/85">{l.body}</p>
        </motion.div>
      </AnimatePresence>
    </section>);

}