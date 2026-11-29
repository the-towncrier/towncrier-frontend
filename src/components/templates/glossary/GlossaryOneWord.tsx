import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeftIcon, ArrowRightIcon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';
import { EASE_OUT } from '../../../utils/motion';

/** One huge word at a time. */
export function GlossaryOneWord({ story }: TemplateProps) {
  const [i, setI] = useState(0);
  const n = story.terms.length;
  const t = story.terms[i];
  return (
    <section className="w-full bg-ink px-6 py-16 text-bone md:px-14 md:py-20">
      <AnimatePresence mode="wait">
        <motion.div key={t.term} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2, ease: EASE_OUT }} className="min-h-[260px]">
          <p className="break-words font-anton text-7xl uppercase leading-none text-criersoft md:text-9xl">{t.term}</p>
          <p className="mt-6 max-w-2xl text-2xl">{t.meaning}</p>
        </motion.div>
      </AnimatePresence>
      <div className="mt-8 flex items-center gap-3">
        <button type="button" onClick={() => setI((i - 1 + n) % n)} aria-label="Previous word" className="flex h-12 w-12 items-center justify-center rounded-full border border-line"><ArrowLeftIcon className="h-5 w-5" /></button>
        <button type="button" onClick={() => setI((i + 1) % n)} aria-label="Next word" className="flex h-12 w-12 items-center justify-center rounded-full bg-crier text-white"><ArrowRightIcon className="h-5 w-5" /></button>
        <span className="ml-2 font-mono text-xs text-criersoft">{i + 1} / {n}</span>
      </div>
    </section>);

}