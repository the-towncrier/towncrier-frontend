import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { TemplateProps } from '../../../types/aiStory';
import { EASE_OUT } from '../../../utils/motion';

/** Crack open a fortune; a fact slips out on a paper strip. */
export function FactsFortune({ story }: TemplateProps) {
  const [i, setI] = useState<number | null>(null);
  const crack = () => setI((v) => v === null ? 0 : (v + 1) % story.facts.length);
  const f = i !== null ? story.facts[i] : null;
  return (
    <section className="flex w-full flex-col items-center bg-crierlight px-6 py-16 text-center md:py-20">
      <button type="button" onClick={crack} aria-label="Crack open a fact" className="flex h-36 w-56 items-center justify-center rounded-t-full rounded-b-[40px] bg-crier font-anton text-3xl uppercase text-white shadow-[0_20px_30px_rgba(31,60,136,0.35)] transition-transform duration-150 active:scale-95">{i === null ? 'Crack me' : 'Another'}</button>
      <div className="mt-8 min-h-[120px]">
        <AnimatePresence mode="wait">
          {f &&
          <motion.div key={i} initial={{ opacity: 0, scaleX: 0.6 }} animate={{ opacity: 1, scaleX: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25, ease: EASE_OUT }} className="max-w-xl bg-white px-6 py-4 shadow-md">
              <p className="font-tight text-lg font-bold text-ink">{f.hook}</p>
              <p className="mt-1 text-sm text-stone">{f.reveal}</p>
            </motion.div>
          }
        </AnimatePresence>
      </div>
    </section>);

}