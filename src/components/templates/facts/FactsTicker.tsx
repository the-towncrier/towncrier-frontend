import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { TemplateProps } from '../../../types/aiStory';

/** Two tickers running opposite ways: hooks on top, reveals below. */
export function FactsTicker({ story }: TemplateProps) {
  const reduce = useReducedMotion();
  const row = (items: string[], dir: 1 | -1, cls: string) =>
  <div className={`overflow-hidden py-4 ${cls}`}>
      <motion.div className="flex w-max gap-10 whitespace-nowrap" animate={reduce ? undefined : { x: dir === 1 ? ['0%', '-50%'] : ['-50%', '0%'] }} transition={{ duration: 34, ease: 'linear', repeat: Infinity }}>
        {[...items, ...items].map((t, i) => <span key={i} className="font-tight text-2xl font-bold">● {t}</span>)}
      </motion.div>
    </div>;

  return (
    <section className="w-full bg-white py-16 md:py-20">
      <h2 className="px-6 font-anton text-6xl uppercase leading-none text-crier md:px-14 md:text-8xl">Did you know</h2>
      <div className="mt-8 -rotate-1">
        {row(story.facts.map((f) => f.hook), 1, 'bg-crier text-white')}
        {row(story.facts.map((f) => f.reveal), -1, 'bg-crierlight text-ink')}
      </div>
    </section>);

}