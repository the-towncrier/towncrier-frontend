import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { TemplateProps } from '../../../types/aiStory';

/** A news ticker of what remains, over a bold headline. */
export function LegacyTicker({ story }: TemplateProps) {
  const reduce = useReducedMotion();
  const items = [...story.legacy, ...story.legacy];
  return (
    <section className="w-full overflow-hidden bg-crierlight text-ink">
      <div className="px-6 py-16 md:px-14 md:py-20">
        <p className="font-mono text-xs">Still felt today</p>
        <h2 className="mt-3 max-w-4xl font-anton text-6xl uppercase leading-[0.88] md:text-8xl">{story.short} never really ended.</h2>
      </div>
      <div className="border-y-4 border-ink bg-crier py-4 text-white">
        <motion.div className="flex w-max gap-12 whitespace-nowrap" animate={reduce ? undefined : { x: ['0%', '-50%'] }} transition={{ duration: 30, ease: 'linear', repeat: Infinity }}>
          {items.map((l, i) =>
          <span key={i} className="font-tight text-xl font-bold">
              <span className="text-tc-sun">●</span> {l.title}: <span className="font-normal text-white/80">{l.body}</span>
            </span>
          )}
        </motion.div>
      </div>
    </section>);

}