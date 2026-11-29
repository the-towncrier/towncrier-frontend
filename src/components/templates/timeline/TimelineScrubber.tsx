import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { TemplateProps } from '../../../types/aiStory';
import { EASE_OUT } from '../../../utils/motion';

/** Drag through time; the event card updates. */
export function TimelineScrubber({ story }: TemplateProps) {
  const [i, setI] = useState(0);
  const e = story.timeline[i];
  const last = story.timeline.length - 1;
  return (
    <section className="w-full bg-ink px-6 py-16 text-bone md:px-14 md:py-20">
      <AnimatePresence mode="wait">
        <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.18, ease: EASE_OUT }} className="min-h-[260px]">
          <p className="font-anton text-8xl leading-none text-criersoft md:text-[150px]">{e.year}</p>
          <p className="mt-4 font-tight text-3xl font-bold">{e.title}</p>
          <p className="mt-2 max-w-xl text-lg text-bone/70">{e.body}</p>
        </motion.div>
      </AnimatePresence>
      <input type="range" min={0} max={last} value={i} onChange={(ev) => setI(Number(ev.target.value))} aria-label="Move through time" className="mt-8 w-full accent-[#9db4f0]" />
      <div className="mt-2 flex justify-between font-mono text-xs text-bone/50">
        {story.timeline.map((t) => <span key={t.year + t.title}>{t.year}</span>)}
      </div>
    </section>);

}