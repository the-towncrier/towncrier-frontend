import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { TemplateProps } from '../../../types/aiStory';
import { usePlayback } from '../../../hooks/usePlayback';

/** A spinning record; the needle drops when you press play. */
export function MediaVinyl({ story }: TemplateProps) {
  const m = story.media;
  const reduce = useReducedMotion();
  const { playing, toggle } = usePlayback(m.seconds);
  return (
    <section className="grid w-full items-center gap-12 bg-crierdeep px-6 py-16 text-white md:grid-cols-2 md:px-14 md:py-20">
      <div className="relative mx-auto aspect-square w-full max-w-[420px]">
        <motion.div animate={playing && !reduce ? { rotate: 360 } : { rotate: 0 }} transition={playing ? { duration: 3, ease: 'linear', repeat: Infinity } : { duration: 0.3 }} className="absolute inset-0 rounded-full bg-[#0b0d12] shadow-[0_30px_60px_rgba(0,0,0,0.4)]">
          {[44, 40, 36, 32].map((r) => <span key={r} className="absolute rounded-full border border-white/5" style={{ inset: `${50 - r}%` }} />)}
          <div className="absolute inset-[32%] overflow-hidden rounded-full">
            <img src={story.image} alt="" className="h-full w-full object-cover" />
          </div>
          <span className="absolute inset-[48.5%] rounded-full bg-crierdeep" />
        </motion.div>
        <motion.div animate={{ rotate: playing ? 24 : 0 }} transition={{ duration: 0.25, ease: 'easeOut' }} className="absolute -right-4 -top-4 h-[60%] w-3 origin-top rounded-full bg-criersoft" />
      </div>
      <div>
        <p className="font-mono text-xs text-criersoft">Side A · {m.length}</p>
        <h2 className="mt-2 font-anton text-6xl uppercase leading-[0.9] md:text-7xl">{m.title}</h2>
        <button type="button" onClick={toggle} className="mt-8 inline-flex h-14 items-center rounded-full bg-tc-sun px-7 font-tight font-bold text-ink">{playing ? 'Lift the needle' : 'Drop the needle'}</button>
        <p className="mt-4 font-mono text-xs text-white/50">{m.note}</p>
      </div>
    </section>);

}