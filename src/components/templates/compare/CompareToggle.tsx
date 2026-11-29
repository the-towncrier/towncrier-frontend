import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { TemplateProps } from '../../../types/aiStory';
import { EASE_OUT } from '../../../utils/motion';

/** A Then / Now switch above one frame. */
export function CompareToggle({ story }: TemplateProps) {
  const c = story.compare;
  const [now, setNow] = useState(false);
  const side = now ? c.now : c.then;
  return (
    <section className="w-full bg-crierlight px-6 py-16 text-ink md:px-14 md:py-20">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="font-tight text-4xl font-extrabold tracking-[-0.05em] text-crier md:text-5xl">{c.subject}</h2>
        <div role="tablist" className="inline-flex rounded-full bg-white p-1">
          {[false, true].map((v) =>
          <button key={String(v)} type="button" role="tab" aria-selected={now === v} onClick={() => setNow(v)} className={`rounded-full px-6 py-2.5 font-tight text-sm font-bold transition-colors duration-150 ${now === v ? 'bg-crier text-white' : 'text-stone'}`}>
              {v ? `Now · ${c.now.year}` : `Then · ${c.then.year}`}
            </button>
          )}
        </div>
      </div>
      <div className="relative mt-8 h-[420px] overflow-hidden rounded-[28px] md:h-[520px]">
        <AnimatePresence mode="wait">
          <motion.img key={side.year} src={side.image} alt={side.caption} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25, ease: EASE_OUT }} className="absolute inset-0 h-full w-full object-cover" />
        </AnimatePresence>
      </div>
      <p className="mt-4 font-serif text-2xl italic">{side.caption}</p>
    </section>);

}