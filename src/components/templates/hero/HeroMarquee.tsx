import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { TemplateProps } from '../../../types/aiStory';

/** The short name runs as a giant marquee band across the image. */
export function HeroMarquee({ story }: TemplateProps) {
  const reduce = useReducedMotion();
  const words = Array.from({ length: 6 }, () => story.short);
  return (
    <section className="relative flex min-h-[640px] w-full flex-col justify-between overflow-hidden bg-ink text-white">
      <img src={story.image} alt={story.imageAlt} className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-ink/40" />
      <p className="relative px-6 pt-8 font-mono text-xs md:px-14">{story.kicker} · {story.period}</p>
      <div className="relative -rotate-2 bg-crier py-4">
        <motion.div className="flex w-max gap-10 whitespace-nowrap font-anton text-7xl uppercase md:text-9xl" animate={reduce ? undefined : { x: ['0%', '-50%'] }} transition={{ duration: 20, ease: 'linear', repeat: Infinity }}>
          {[...words, ...words].map((w, i) =>
          <span key={i} className={i % 2 ? 'text-tc-sun' : ''}>{w} ●</span>
          )}
        </motion.div>
      </div>
      <div className="relative px-6 pb-10 md:px-14">
        <h1 className="max-w-3xl font-tight text-3xl font-extrabold tracking-[-0.04em] md:text-5xl">{story.title}</h1>
        <p className="mt-2 max-w-xl text-white/80">{story.hook}</p>
      </div>
    </section>);

}