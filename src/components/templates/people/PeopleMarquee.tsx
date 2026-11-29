import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { TemplateProps } from '../../../types/aiStory';

/** Names scroll past in huge type, roles in between. */
export function PeopleMarquee({ story }: TemplateProps) {
  const reduce = useReducedMotion();
  const row = [...story.people, ...story.people];
  return (
    <section className="w-full overflow-hidden bg-crierlight py-16 md:py-20">
      <motion.ul className="flex w-max items-baseline gap-10 whitespace-nowrap" animate={reduce ? undefined : { x: ['0%', '-50%'] }} transition={{ duration: 30, ease: 'linear', repeat: Infinity }}>
        {row.map((p, i) =>
        <li key={i} className="flex items-baseline gap-4" aria-hidden={i >= story.people.length}>
            <span className="font-anton text-7xl uppercase text-ink md:text-9xl">{p.name}</span>
            <span className="rounded-full bg-crier px-4 py-1 text-sm font-semibold text-white">{p.role}</span>
          </li>
        )}
      </motion.ul>
    </section>);

}