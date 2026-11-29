import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { TemplateProps } from '../../../types/aiStory';
import { EASE_OUT } from '../../../utils/motion';

/** Tabs by label; one number fills the stage at a time. */
export function StatsTabs({ story }: TemplateProps) {
  const [i, setI] = useState(0);
  const s = story.stats[i];
  return (
    <section className="w-full bg-white px-6 py-16 text-ink md:px-14 md:py-20">
      <div role="tablist" aria-label="Statistics" className="flex flex-wrap gap-2 border-b border-hair pb-4">
        {story.stats.map((x, k) => <button key={x.label} type="button" role="tab" aria-selected={k === i} onClick={() => setI(k)} className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-150 ${k === i ? 'bg-crier text-white' : 'bg-crierlight text-crier hover:bg-criersoft'}`}>{x.label}</button>)}
      </div>
      <AnimatePresence mode="wait">
        <motion.p key={s.label} role="tabpanel" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2, ease: EASE_OUT }} className="mt-10 font-anton text-[24vw] leading-[0.85] text-crier md:text-[200px]">{s.value}</motion.p>
      </AnimatePresence>
    </section>);

}