import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { TemplateProps } from '../../../types/aiStory';
import { formatTime, usePlayback } from '../../../hooks/usePlayback';

/** A boombox whose speakers pulse with the beat. */
export function MediaBoombox({ story }: TemplateProps) {
  const m = story.media;
  const reduce = useReducedMotion();
  const { playing, t, toggle } = usePlayback(m.seconds);
  const pulse = playing && !reduce ? { scale: [1, 1.06, 1] } : { scale: 1 };
  return (
    <section className="w-full bg-crierlight px-6 py-16 md:py-20">
      <div className="mx-auto max-w-3xl rounded-[36px] bg-crier p-6 shadow-[0_30px_60px_rgba(31,60,136,0.35)]">
        <div className="mx-auto mb-4 h-4 w-1/2 rounded-full bg-crierdeep" aria-hidden />
        <div className="grid grid-cols-[1fr_1.2fr_1fr] items-center gap-4">
          {[0, 2].map((k) =>
          <motion.div key={k} animate={pulse} transition={playing ? { duration: 0.5, repeat: Infinity } : { duration: 0.2 }} className={`flex aspect-square items-center justify-center rounded-full bg-crierdeep ${k === 2 ? 'order-3' : ''}`}>
              <span className="h-1/2 w-1/2 rounded-full border-8 border-criersoft bg-ink" />
            </motion.div>
          )}
          <div className="order-2 rounded-[14px] bg-white p-4 text-center text-ink">
            <p className="font-marker text-lg leading-tight">{m.title}</p>
            <p className="mt-2 font-mono text-sm">{formatTime(t)} / {m.length}</p>
            <button type="button" onClick={toggle} className="mt-3 h-10 w-full rounded-full bg-ink font-tight text-sm font-bold text-white">{playing ? '■ Stop' : '▶ Play'}</button>
          </div>
        </div>
      </div>
      <p className="mt-4 text-center font-mono text-[11px] text-ink/70">{m.note}</p>
    </section>);

}