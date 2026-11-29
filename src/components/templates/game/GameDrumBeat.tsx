import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { TemplateProps } from '../../../types/aiStory';
import { Gangan } from '../../mascot/Gangan';

const BEAT = 700;
const ROUNDS = 8;

/** Tap Gangan on the beat. Each good hit unlocks a word of the story's hook. */
export function GameDrumBeat({ story }: TemplateProps) {
  const [running, setRunning] = useState(false);
  const [pulse, setPulse] = useState(0);
  const [hits, setHits] = useState<number[]>([]);
  const startRef = useRef(0);

  useEffect(() => {
    if (!running) return;
    startRef.current = performance.now();
    const id = window.setInterval(() => setPulse((p) => p + 1), BEAT);
    return () => window.clearInterval(id);
  }, [running]);

  const tap = () => {
    if (!running) return;
    const t = performance.now() - startRef.current;
    const off = Math.abs((t + BEAT / 2) % BEAT - BEAT / 2);
    const score = Math.max(0, Math.round(100 - off / (BEAT / 2) * 100));
    setHits((h) => {
      const n = [...h, score];
      if (n.length >= ROUNDS) setRunning(false);
      return n;
    });
  };

  const words = story.hook.split(' ');
  const good = hits.filter((s) => s >= 60).length;
  const shown = Math.round(good / ROUNDS * words.length);
  const avg = hits.length ? Math.round(hits.reduce((a, b) => a + b, 0) / hits.length) : 0;

  return (
    <section className="grid w-full items-center gap-10 bg-crierdeep px-6 py-16 text-white md:grid-cols-2 md:px-14 md:py-20">
      <div className="flex flex-col items-center">
        <button type="button" onClick={tap} aria-label="Tap the drum" className="relative rounded-full focus:outline-none focus-visible:ring-4 focus-visible:ring-tc-sun">
          {running && <motion.span key={pulse} initial={{ scale: 0.7, opacity: 0.7 }} animate={{ scale: 1.3, opacity: 0 }} transition={{ duration: 0.6, ease: 'easeOut' }} className="absolute inset-0 rounded-full border-4 border-tc-sun" />}
          <Gangan mood={running ? 'excited' : 'listening'} size={240} trackCursor={false} label="" />
        </button>
        <p className="mt-4 font-mono text-xs text-criersoft">{running ? `Tap ${hits.length + 1} of ${ROUNDS}` : hits.length ? `Accuracy ${avg}%` : 'Tap the drum when the ring flashes'}</p>
      </div>
      <div>
        <h2 className="font-anton text-6xl uppercase leading-[0.88] md:text-7xl">Talk to<br /><span className="text-tc-sun">the drum.</span></h2>
        <p className="mt-6 min-h-[4.5em] font-serif text-2xl italic leading-snug">
          {words.map((w, i) =>
          <span key={i} className={i < shown ? 'text-white' : 'text-white/15'}>{w} </span>
          )}
        </p>
        <button type="button" onClick={() => {setHits([]);setPulse(0);setRunning(true);}} disabled={running} className="mt-6 h-14 rounded-full bg-tc-sun px-7 font-tight font-bold text-ink disabled:opacity-50">
          {hits.length ? 'Drum again' : 'Start drumming'}
        </button>
      </div>
    </section>);

}