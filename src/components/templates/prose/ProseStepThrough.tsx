import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeftIcon, ArrowRightIcon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';
import { EASE_OUT } from '../../../utils/motion';

/** One paragraph at a time, like turning pages. */
export function ProseStepThrough({ story }: TemplateProps) {
  const [i, setI] = useState(0);
  const n = story.body.length;
  return (
    <section className="w-full bg-crier px-6 py-16 text-white md:px-14 md:py-20">
      <div className="mx-auto max-w-3xl">
        <div className="flex gap-1.5" aria-hidden>{story.body.map((_, k) => <span key={k} className={`h-1 flex-1 rounded-full ${k <= i ? 'bg-tc-sun' : 'bg-white/20'}`} />)}</div>
        <div className="mt-10 min-h-[240px]">
          <AnimatePresence mode="wait">
            <motion.p key={i} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -12 }} transition={{ duration: 0.2, ease: EASE_OUT }} className="font-serif text-2xl leading-relaxed md:text-3xl">{story.body[i]}</motion.p>
          </AnimatePresence>
        </div>
        <div className="mt-8 flex items-center justify-between">
          <button type="button" onClick={() => setI((v) => Math.max(0, v - 1))} disabled={i === 0} aria-label="Previous page" className="flex h-12 w-12 items-center justify-center rounded-full border border-white/40 disabled:opacity-30"><ArrowLeftIcon className="h-5 w-5" /></button>
          <span className="font-mono text-xs text-criersoft">{i + 1} / {n}</span>
          <button type="button" onClick={() => setI((v) => Math.min(n - 1, v + 1))} disabled={i === n - 1} aria-label="Next page" className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-crier disabled:opacity-30"><ArrowRightIcon className="h-5 w-5" /></button>
        </div>
      </div>
    </section>);

}