import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { TemplateProps } from '../../../types/aiStory';
import { usePlayback } from '../../../hooks/usePlayback';

/** A gramophone: the record spins while it plays. For early-1900s stories. */
export function MediaGramophone({ story }: TemplateProps) {
  const m = story.media;
  const reduce = useReducedMotion();
  const { playing, toggle } = usePlayback(m.seconds);
  return (
    <section className="grid w-full items-center gap-10 bg-canvas px-6 py-16 text-ink md:grid-cols-2 md:px-14 md:py-20">
      <svg viewBox="0 0 200 200" className="mx-auto w-full max-w-[320px]" aria-hidden>
        <path d="M110 40 C 160 10, 200 30, 195 70 L 130 95 Z" fill="#1f3c88" />
        <rect x="40" y="130" width="130" height="50" rx="6" fill="#16296b" />
        <motion.g style={{ originX: '105px', originY: '120px' }} animate={playing && !reduce ? { rotate: 360 } : { rotate: 0 }} transition={{ duration: 2, ease: 'linear', repeat: playing ? Infinity : 0 }}>
          <ellipse cx="105" cy="120" rx="58" ry="14" fill="#0f131c" />
          <ellipse cx="105" cy="120" rx="14" ry="4" fill="#ffd23d" />
        </motion.g>
        <path d="M128 98 L 118 116" stroke="#667085" strokeWidth="4" strokeLinecap="round" />
      </svg>
      <div>
        <p className="font-serif text-2xl italic text-crier">Now on the gramophone</p>
        <h2 className="mt-2 font-serif text-5xl leading-tight">{m.title}</h2>
        <button type="button" onClick={toggle} className="mt-8 h-12 rounded-full bg-crier px-6 font-tight font-bold text-white">{playing ? 'Lift the needle' : 'Drop the needle'}</button>
        <p className="mt-3 font-mono text-xs text-ink/60">{m.length} · {m.note}</p>
      </div>
    </section>);

}