import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { TemplateProps } from '../../../types/aiStory';
import { Gangan } from '../../mascot/Gangan';
import { EASE_OUT } from '../../../utils/motion';

/** Gangan walks along the line to each event you pick. */
export function TimelineGanganWalk({ story }: TemplateProps) {
  const [i, setI] = useState(0);
  const n = story.timeline.length;
  const pct = n > 1 ? i / (n - 1) * 100 : 50;
  const e = story.timeline[i];
  return (
    <section className="w-full bg-crierlight px-6 py-16 md:px-14 md:py-20">
      <div className="relative mx-4 h-28">
        <motion.div className="absolute bottom-4 -translate-x-1/2" animate={{ left: `${pct}%` }} transition={{ duration: 0.3, ease: EASE_OUT }}>
          <Gangan mood="excited" size={72} trackCursor={false} label="" />
        </motion.div>
        <span className="absolute inset-x-0 bottom-3 h-1 rounded-full bg-crier" aria-hidden />
      </div>
      <div className="mx-4 flex justify-between">
        {story.timeline.map((x, k) =>
        <button key={x.year + x.title} type="button" onClick={() => setI(k)} aria-pressed={k === i} className={`-translate-x-1/2 first:translate-x-0 last:translate-x-0 rounded-full px-3 py-1.5 font-mono text-xs transition-colors duration-150 ${k === i ? 'bg-crier text-white' : 'bg-white text-crier hover:bg-criersoft'}`}>{x.year}</button>
        )}
      </div>
      <div className="mt-8 rounded-[24px] bg-white p-6" aria-live="polite">
        <p className="font-tight text-2xl font-bold text-ink">{e.title}</p>
        <p className="mt-1 text-stone">{e.body}</p>
      </div>
    </section>);

}