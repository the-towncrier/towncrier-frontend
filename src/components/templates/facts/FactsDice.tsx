import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { TemplateProps } from '../../../types/aiStory';

const PIPS: Record<number, [number, number][]> = {
  1: [[50, 50]], 2: [[28, 28], [72, 72]], 3: [[28, 28], [50, 50], [72, 72]],
  4: [[28, 28], [72, 28], [28, 72], [72, 72]], 5: [[28, 28], [72, 28], [50, 50], [28, 72], [72, 72]],
  6: [[28, 25], [72, 25], [28, 50], [72, 50], [28, 75], [72, 75]]
};

/** Roll the die; it picks which fact you get. */
export function FactsDice({ story }: TemplateProps) {
  const [face, setFace] = useState(1);
  const [spin, setSpin] = useState(0);
  const roll = () => {setFace(1 + Math.floor(Math.random() * Math.min(6, story.facts.length)));setSpin((s) => s + 1);};
  const f = story.facts[(face - 1) % story.facts.length];
  return (
    <section className="grid w-full items-center gap-10 bg-ink px-6 py-16 text-bone md:grid-cols-[260px_1fr] md:px-14 md:py-20">
      <button type="button" onClick={roll} aria-label="Roll the die" className="mx-auto">
        <motion.svg key={spin} viewBox="0 0 100 100" className="h-48 w-48" initial={{ rotate: -90, scale: 0.9 }} animate={{ rotate: 0, scale: 1 }} transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}>
          <rect x="4" y="4" width="92" height="92" rx="18" fill="#ffd23d" />
          {PIPS[face].map(([x, y], k) => <circle key={k} cx={x} cy={y} r="8" fill="#0f131c" />)}
        </motion.svg>
      </button>
      <div aria-live="polite">
        <p className="font-mono text-xs text-criersoft">You rolled a {face}</p>
        <p className="mt-2 font-tight text-3xl font-bold leading-tight">{f.hook}</p>
        <p className="mt-2 text-lg text-bone/70">{f.reveal}</p>
        <button type="button" onClick={roll} className="mt-6 h-12 rounded-full bg-crier px-6 font-tight font-bold text-white">Roll again</button>
      </div>
    </section>);

}