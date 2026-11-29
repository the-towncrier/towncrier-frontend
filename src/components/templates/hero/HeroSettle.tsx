import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { TemplateProps } from '../../../types/aiStory';
import { EASE_OUT } from '../../../utils/motion';

/** The image settles in from a slight zoom on load; the title fades up after. */
export function HeroSettle({ story }: TemplateProps) {
  const reduce = useReducedMotion();
  return (
    <section className="relative flex w-full items-end overflow-hidden bg-ink px-6 py-14 text-white md:min-h-[640px] md:px-14">
      <motion.img src={story.image} alt={story.imageAlt} initial={reduce ? false : { scale: 1.06 }} animate={{ scale: 1 }} transition={{ duration: 0.3, ease: EASE_OUT }} className="absolute inset-0 h-full w-full object-cover opacity-75" />
      <motion.div initial={reduce ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25, delay: 0.1, ease: EASE_OUT }} className="relative mt-56 max-w-3xl md:mt-0">
        <p className="w-fit rounded-full bg-crier px-3 py-1 font-mono text-xs">{story.kicker}</p>
        <h1 className="mt-4 font-tight text-5xl font-extrabold leading-[1] tracking-[-0.05em] md:text-7xl">{story.title}</h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/90">{story.hook}</p>
      </motion.div>
    </section>);

}