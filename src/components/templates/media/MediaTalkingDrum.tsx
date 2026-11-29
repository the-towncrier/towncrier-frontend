import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { PauseIcon, PlayIcon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';
import { formatTime, usePlayback } from '../../../hooks/usePlayback';

/** A talking drum that pulses while the story plays. The town crier's own instrument. */
export function MediaTalkingDrum({ story }: TemplateProps) {
  const m = story.media;
  const reduce = useReducedMotion();
  const { playing, t, toggle } = usePlayback(m.seconds);
  return (
    <section className="grid w-full items-center gap-10 bg-crier px-6 py-16 text-white md:grid-cols-2 md:px-14 md:py-20">
      <motion.svg viewBox="0 0 120 160" className="mx-auto h-64 w-48" animate={playing && !reduce ? { scaleX: [1, 0.94, 1] } : { scaleX: 1 }} transition={{ duration: 0.45, repeat: playing ? Infinity : 0, ease: 'easeInOut' }} aria-hidden>
        <ellipse cx="60" cy="18" rx="44" ry="12" fill="#ffd23d" />
        <path d="M16 18 C 40 60, 40 100, 16 142 L104 142 C 80 100, 80 60, 104 18 Z" fill="#16296b" />
        {Array.from({ length: 9 }).map((_, i) => <line key={i} x1={20 + i * 10} y1="22" x2={20 + i * 10} y2="138" stroke="#9db4f0" strokeWidth="1.5" />)}
        <ellipse cx="60" cy="142" rx="44" ry="12" fill="#ffd23d" />
      </motion.svg>
      <div>
        <p className="font-mono text-xs text-tc-sun">Hear it told</p>
        <h2 className="mt-2 font-anton text-5xl uppercase leading-[0.9] md:text-6xl">{m.title}</h2>
        <p className="mt-3 text-white/80">{m.note}</p>
        <button type="button" onClick={toggle} className="mt-8 inline-flex h-14 items-center gap-3 rounded-full bg-tc-sun px-7 font-tight font-bold text-ink">{playing ? <PauseIcon className="h-5 w-5" /> : <PlayIcon className="h-5 w-5" />}{playing ? 'Pause' : 'Play'} · {formatTime(t)} / {m.length}</button>
      </div>
    </section>);

}