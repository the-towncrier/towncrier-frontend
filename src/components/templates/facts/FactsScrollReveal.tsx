import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { TemplateProps } from '../../../types/aiStory';
import { EASE_OUT } from '../../../utils/motion';

/** Each fact slides in as it scrolls into view. */
export function FactsScrollReveal({ story }: TemplateProps) {
  const reduce = useReducedMotion();
  return (
    <section className="w-full bg-crierlight px-6 py-16 md:py-20">
      <ul className="mx-auto max-w-3xl space-y-6">
        {story.facts.map((f, i) =>
        <motion.li key={f.hook} initial={reduce ? false : { opacity: 0, x: i % 2 ? 24 : -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-15%' }} transition={{ duration: 0.3, ease: EASE_OUT }} className={`rounded-[24px] p-6 ${i % 2 ? 'ml-auto bg-crier text-white' : 'bg-white text-ink'} max-w-xl`}>
            <p className="font-tight text-xl font-bold">{f.hook}</p>
            <p className="mt-1 opacity-80">{f.reveal}</p>
          </motion.li>
        )}
      </ul>
    </section>);

}