import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { TemplateProps } from '../../../types/aiStory';

/** Tap the first domino; the effects topple one after another. */
export function LegacyDominoes({ story }: TemplateProps) {
  const [fallen, setFallen] = useState(false);
  const all = [{ title: story.short, body: story.hook, when: story.year }, ...story.legacy];
  return (
    <section className="w-full bg-crierdeep px-6 py-16 text-white md:px-14 md:py-20">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 className="font-anton text-5xl uppercase leading-none md:text-7xl">One thing led to another</h2>
        <button type="button" onClick={() => setFallen((f) => !f)} className="h-12 rounded-full bg-tc-sun px-6 font-tight font-bold text-ink">{fallen ? 'Stand them up' : 'Push the first one'}</button>
      </div>
      <ol className="mt-12 grid gap-4 md:grid-cols-[repeat(auto-fit,minmax(170px,1fr))]">
        {all.map((d, i) =>
        <motion.li key={d.title} animate={{ rotate: fallen ? -8 : 0, y: fallen ? 6 : 0 }} transition={{ duration: 0.2, delay: fallen ? i * 0.06 : 0, ease: 'easeOut' }} className={`flex min-h-[240px] origin-bottom-left flex-col rounded-[18px] p-5 ${i === 0 ? 'bg-white text-crier' : 'bg-crier'}`}>
            <span className="font-mono text-xs opacity-70">{d.when ?? ''}</span>
            <span className="mt-auto font-tight text-xl font-bold leading-tight">{d.title}</span>
            <span className={`mt-2 text-sm ${i === 0 ? 'text-ink/70' : 'text-white/70'}`}>{d.body}</span>
          </motion.li>
        )}
      </ol>
    </section>);

}