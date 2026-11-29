import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { TemplateProps } from '../../../types/aiStory';

/** Words and meanings scrolling past on a yellow band. */
export function GlossaryTicker({ story }: TemplateProps) {
  const reduce = useReducedMotion();
  const items = [...story.terms, ...story.terms];
  return (
    <section className="w-full overflow-hidden bg-white py-16">
      <div className="bg-crierlight py-5">
        <motion.ul className="flex w-max gap-12 whitespace-nowrap" animate={reduce ? undefined : { x: ['0%', '-50%'] }} transition={{ duration: 30, ease: 'linear', repeat: Infinity }}>
          {items.map((t, i) =>
          <li key={i} className="text-xl text-ink"><span className="font-anton uppercase text-crier">{t.term}</span> — {t.meaning}</li>
          )}
        </motion.ul>
      </div>
      <p className="mt-4 px-6 font-mono text-xs text-stone md:px-14">{story.terms.length} words from {story.short}</p>
    </section>);

}