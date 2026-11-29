import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { TemplateProps } from '../../../types/aiStory';
import { ACCENTS } from '../../../utils/storyAccent';

/** A running ticker of figures. A breather between sections. */
export function StatsTicker({ story }: TemplateProps) {
  const a = ACCENTS[story.accent];
  const reduce = useReducedMotion();
  const items = [...story.stats, ...story.stats];
  return (
    <section className="w-full overflow-hidden bg-ink py-10 text-bone">
      <motion.ul
        className="flex w-max gap-14 whitespace-nowrap"
        animate={reduce ? undefined : { x: ['0%', '-50%'] }}
        transition={{ duration: 24, ease: 'linear', repeat: Infinity }}>
        
        {items.map((s, i) =>
        <li key={i} className="flex items-baseline gap-4">
            <span className={`font-anton text-6xl leading-none md:text-7xl ${a.onDark}`}>{s.value}</span>
            <span className="text-base text-bone/70">{s.label}</span>
            <span className="ml-10 text-bone/30" aria-hidden>●</span>
          </li>
        )}
      </motion.ul>
    </section>);

}