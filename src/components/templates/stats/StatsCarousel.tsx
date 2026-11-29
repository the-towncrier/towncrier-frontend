import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRightIcon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';
import { EASE_OUT } from '../../../utils/motion';

/** One number fills the screen; tap for the next. */
export function StatsCarousel({ story }: TemplateProps) {
  const [i, setI] = useState(0);
  const s = story.stats[i];
  return (
    <section className="flex min-h-[480px] w-full flex-col justify-between bg-ink px-6 py-14 text-bone md:px-14">
      <p className="font-mono text-xs text-criersoft">{i + 1} / {story.stats.length}</p>
      <AnimatePresence mode="wait">
        <motion.div key={i} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.2, ease: EASE_OUT }}>
          <p className="font-anton text-[26vw] leading-[0.85] text-criersoft md:text-[200px]">{s.value}</p>
          <p className="mt-4 max-w-xl text-2xl">{s.label}</p>
        </motion.div>
      </AnimatePresence>
      <button type="button" onClick={() => setI((i + 1) % story.stats.length)} className="inline-flex h-14 w-fit items-center gap-2 rounded-full bg-crier px-7 font-tight font-bold text-white">Next number <ArrowRightIcon className="h-5 w-5" /></button>
    </section>);

}