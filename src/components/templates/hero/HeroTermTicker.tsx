import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { TemplateProps } from '../../../types/aiStory';

/** Image and title, with the story's key words drifting past in a ticker below. */
export function HeroTermTicker({ story }: TemplateProps) {
  const reduce = useReducedMotion();
  const words = [...story.terms.map((t) => t.term), story.place, story.period];
  const row = [...words, ...words];
  return (
    <section className="w-full overflow-hidden bg-crier text-white">
      <div className="grid gap-10 px-6 py-14 md:grid-cols-12 md:px-14 md:py-20">
        <div className="md:col-span-6 md:self-center">
          <p className="font-mono text-xs text-criersoft">{story.kicker}</p>
          <h1 className="mt-4 font-tight text-5xl font-extrabold leading-[1] tracking-[-0.05em] md:text-6xl">{story.title}</h1>
          <p className="mt-6 text-lg leading-relaxed text-white/85">{story.hook}</p>
        </div>
        <img src={story.image} alt={story.imageAlt} className="aspect-[4/3] w-full rounded-[24px] object-cover md:col-span-6" />
      </div>
      <div className="border-t border-white/20 bg-crierdeep py-4" aria-hidden>
        <motion.div className="flex w-max gap-10 whitespace-nowrap font-anton text-2xl uppercase" animate={reduce ? undefined : { x: ['0%', '-50%'] }} transition={{ duration: 30, ease: 'linear', repeat: Infinity }}>
          {row.map((w, i) => <span key={i} className="flex items-center gap-10">{w}<span className="h-2 w-2 rounded-full bg-criersoft" /></span>)}
        </motion.div>
      </div>
    </section>);

}