import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ShuffleIcon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';
import { EASE_OUT } from '../../../utils/motion';

/** A single huge fact; the button deals the next. */
export function FactsOneAtATime({ story }: TemplateProps) {
  const [i, setI] = useState(0);
  const f = story.facts[i];
  return (
    <section className="flex min-h-[520px] w-full flex-col justify-between bg-crierlight px-6 py-14 text-ink md:px-14">
      <p className="font-mono text-xs">Fact {i + 1} of {story.facts.length}</p>
      <AnimatePresence mode="wait">
        <motion.div key={i} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.22, ease: EASE_OUT }}>
          <p className="max-w-5xl font-tight text-4xl font-extrabold leading-[1] tracking-[-0.05em] md:text-7xl">{f.hook}</p>
          <p className="mt-6 max-w-2xl text-xl font-medium md:text-2xl">{f.reveal}</p>
        </motion.div>
      </AnimatePresence>
      <button type="button" onClick={() => setI((i + 1) % story.facts.length)} className="inline-flex h-14 w-fit items-center gap-2 rounded-full bg-crier px-7 font-tight font-bold text-white transition-transform duration-150 active:scale-[0.97]">
        <ShuffleIcon className="h-5 w-5" /> Another one
      </button>
    </section>);

}