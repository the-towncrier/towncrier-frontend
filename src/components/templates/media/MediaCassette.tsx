import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { PauseIcon, PlayIcon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';
import { formatTime, usePlayback } from '../../../hooks/usePlayback';

/** A field-recording cassette with turning reels. */
export function MediaCassette({ story }: TemplateProps) {
  const m = story.media;
  const reduce = useReducedMotion();
  const { playing, t, toggle } = usePlayback(m.seconds);
  const spin = playing && !reduce ? { rotate: 360 } : { rotate: 0 };
  return (
    <section className="w-full bg-ink px-6 py-16 md:px-14 md:py-20">
      <div className="mx-auto max-w-2xl rounded-[24px] bg-crier p-6 shadow-[0_30px_60px_rgba(0,0,0,0.4)]">
        <div className="rounded-[14px] bg-white p-4 text-ink">
          <div className="flex justify-between font-marker text-xl"><span>{m.title}</span><span className="text-crier">A</span></div>
          <div className="mt-4 flex items-center justify-between rounded-full bg-ink px-8 py-5">
            {[0, 1].map((k) =>
            <motion.span key={k} animate={spin} transition={playing ? { duration: 2, ease: 'linear', repeat: Infinity } : { duration: 0.3 }} className="relative flex h-16 w-16 items-center justify-center rounded-full bg-white">
                {[0, 60, 120].map((r) => <span key={r} className="absolute h-1.5 w-10 rounded-full bg-ink" style={{ transform: `rotate(${r}deg)` }} />)}
              </motion.span>
            )}
          </div>
        </div>
        <div className="mt-5 flex items-center justify-between text-white">
          <button type="button" onClick={toggle} className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 font-tight font-bold text-crier">
            {playing ? <PauseIcon className="h-4 w-4" fill="currentColor" /> : <PlayIcon className="h-4 w-4" fill="currentColor" />} {playing ? 'Stop' : 'Play tape'}
          </button>
          <span className="font-mono text-sm">{formatTime(t)} / {m.length}</span>
        </div>
      </div>
      <p className="mt-6 text-center font-mono text-xs text-bone/50">{m.note}</p>
    </section>);

}