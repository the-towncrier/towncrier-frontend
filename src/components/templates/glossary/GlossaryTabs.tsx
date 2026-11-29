import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { TemplateProps } from '../../../types/aiStory';
import { EASE_OUT } from '../../../utils/motion';

/** Pick a word from the row; its meaning fills the stage. */
export function GlossaryTabs({ story }: TemplateProps) {
  const [i, setI] = useState(0);
  const t = story.terms[i];
  return (
    <section className="w-full bg-crier px-6 py-16 text-white md:px-14 md:py-20">
      <div role="tablist" aria-label="Terms" className="flex flex-wrap gap-2">
        {story.terms.map((x, k) =>
        <button key={x.term} type="button" role="tab" aria-selected={k === i} onClick={() => setI(k)} className={`rounded-full px-4 py-2 font-tight text-sm font-bold transition-colors duration-150 ${k === i ? 'bg-white text-crier' : 'bg-white/10 hover:bg-white/20'}`}>{x.term}</button>
        )}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={t.term} role="tabpanel" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2, ease: EASE_OUT }} className="mt-12 min-h-[220px]">
          <p className="font-anton text-7xl uppercase leading-none md:text-9xl">{t.term}</p>
          <p className="mt-6 max-w-2xl text-2xl text-white/85">{t.meaning}</p>
        </motion.div>
      </AnimatePresence>
    </section>);

}