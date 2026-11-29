import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { PauseIcon, PlayIcon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';
import { formatTime, usePlayback } from '../../../hooks/usePlayback';

const N = 24;

/** Equaliser bars bounce while the audio plays. */
export function MediaEqualizer({ story }: TemplateProps) {
  const m = story.media;
  const reduce = useReducedMotion();
  const { playing, t, toggle } = usePlayback(m.seconds);
  return (
    <section className="grid w-full items-center gap-10 bg-crier px-6 py-16 text-white md:grid-cols-2 md:px-14 md:py-20">
      <div>
        <p className="font-mono text-xs text-criersoft">Now playing</p>
        <h2 className="mt-2 font-anton text-6xl uppercase leading-[0.9] md:text-7xl">{m.title}</h2>
        <div className="mt-8 flex items-center gap-4">
          <button type="button" onClick={toggle} aria-label={playing ? 'Pause' : 'Play'} className="flex h-16 w-16 items-center justify-center rounded-full bg-tc-sun text-ink">{playing ? <PauseIcon className="h-7 w-7" fill="currentColor" /> : <PlayIcon className="ml-1 h-7 w-7" fill="currentColor" />}</button>
          <span className="font-mono text-sm">{formatTime(t)} / {m.length}</span>
        </div>
      </div>
      <div className="flex h-[240px] items-end gap-1.5 rounded-[24px] bg-crierdeep p-5" aria-hidden>
        {Array.from({ length: N }).map((_, i) =>
        <motion.span key={i} className="flex-1 rounded-t-[4px] bg-criersoft" initial={{ height: '12%' }} animate={playing && !reduce ? { height: ['15%', `${40 + i * 37 % 55}%`, '20%'] } : { height: '12%' }} transition={playing && !reduce ? { duration: 0.6 + i % 5 * 0.12, repeat: Infinity, ease: 'easeInOut' } : { duration: 0.2 }} />
        )}
      </div>
    </section>);

}