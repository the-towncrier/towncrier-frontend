import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { TemplateProps } from '../../../types/aiStory';

/** The quote scrolls past in giant type. */
export function QuoteTicker({ story }: TemplateProps) {
  const reduce = useReducedMotion();
  const q = story.quote;
  return (
    <section className="w-full overflow-hidden bg-crier py-16 text-white md:py-20">
      <motion.p className="flex w-max gap-16 whitespace-nowrap font-anton text-7xl uppercase leading-none md:text-9xl" animate={reduce ? undefined : { x: ['0%', '-50%'] }} transition={{ duration: 28, ease: 'linear', repeat: Infinity }} aria-hidden>
        <span>“{q.text}”</span><span className="text-tc-sun">“{q.text}”</span>
      </motion.p>
      <p className="sr-only">“{q.text}”</p>
      <p className="mt-8 px-6 font-mono text-xs text-criersoft md:px-14">— {q.by}</p>
    </section>);

}