import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { TemplateProps } from '../../../types/aiStory';
import { EASE_OUT } from '../../../utils/motion';

/** Drag the past away to uncover the present underneath. */
export function CompareSwipeAway({ story }: TemplateProps) {
  const c = story.compare;
  const [gone, setGone] = useState(false);
  return (
    <section className="flex w-full flex-col items-center bg-crierlight px-6 py-16 md:py-20">
      <div className="relative h-[460px] w-full max-w-xl">
        <figure className="absolute inset-0 overflow-hidden rounded-[28px] bg-white p-3 shadow-lg">
          <img src={c.now.image} alt={c.now.caption} className="h-[calc(100%-36px)] w-full rounded-[20px] object-cover" />
          <figcaption className="mt-2 font-mono text-xs text-crier">{c.now.year} · {c.now.caption}</figcaption>
        </figure>
        <AnimatePresence>
          {!gone &&
          <motion.figure drag="x" dragConstraints={{ left: 0, right: 0 }} dragElastic={0.8} onDragEnd={(_, info) => {if (Math.abs(info.offset.x) > 120) setGone(true);}} exit={{ x: 500, rotate: 12, opacity: 0 }} transition={{ duration: 0.25, ease: EASE_OUT }} className="absolute inset-0 cursor-grab overflow-hidden rounded-[28px] bg-canvas p-3 shadow-xl active:cursor-grabbing">
              <img src={c.then.image} alt={c.then.caption} draggable={false} className="pointer-events-none h-[calc(100%-36px)] w-full rounded-[20px] object-cover sepia-[.3]" />
              <figcaption className="mt-2 font-mono text-xs text-ink">{c.then.year} · drag me away →</figcaption>
            </motion.figure>
          }
        </AnimatePresence>
      </div>
      <button type="button" onClick={() => setGone((g) => !g)} className="mt-6 h-12 rounded-full bg-crier px-6 font-tight font-bold text-white">{gone ? 'Bring back the past' : 'Show the present'}</button>
    </section>);

}