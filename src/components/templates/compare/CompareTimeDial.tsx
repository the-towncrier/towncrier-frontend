import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { TemplateProps } from '../../../types/aiStory';
import { EASE_OUT } from '../../../utils/motion';

/** A time machine dial: turn it to travel between years. */
export function CompareTimeDial({ story }: TemplateProps) {
  const c = story.compare;
  const [now, setNow] = useState(false);
  const s = now ? c.now : c.then;
  return (
    <section className="grid w-full items-center gap-10 bg-ink px-6 py-16 text-bone md:grid-cols-[1fr_280px] md:px-14 md:py-20">
      <div className="relative h-[460px] overflow-hidden rounded-[24px]">
        <img src={c.then.image} alt={c.then.caption} className="absolute inset-0 h-full w-full object-cover" />
        <img src={c.now.image} alt={c.now.caption} className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${now ? 'opacity-100' : 'opacity-0'}`} />
      </div>
      <div className="flex flex-col items-center">
        <button type="button" onClick={() => setNow((v) => !v)} aria-label={`Travel to ${now ? c.then.year : c.now.year}`} className="relative h-48 w-48 rounded-full border-8 border-char bg-crier shadow-[inset_0_-10px_0_rgba(0,0,0,0.2)]">
          <motion.span animate={{ rotate: now ? 120 : -120 }} transition={{ duration: 0.3, ease: EASE_OUT }} className="absolute left-1/2 top-1/2 h-20 w-2 origin-bottom -translate-x-1/2 -translate-y-full rounded-full bg-tc-sun" />
          <span className="absolute left-1/2 top-1/2 h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white" />
        </button>
        <div className="mt-3 flex w-48 justify-between font-mono text-xs text-criersoft"><span>{c.then.year}</span><span>{c.now.year}</span></div>
        <p className="mt-6 font-anton text-6xl text-tc-sun">{s.year}</p>
        <p className="mt-2 text-center text-sm text-bone/70">{s.caption}</p>
      </div>
    </section>);

}