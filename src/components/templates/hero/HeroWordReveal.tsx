import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { TemplateProps } from '../../../types/aiStory';
import { EASE_OUT } from '../../../utils/motion';

/** The title arrives word by word on first view; the image sits quietly below. */
export function HeroWordReveal({ story }: TemplateProps) {
  const reduce = useReducedMotion();
  const words = story.title.split(' ');
  return (
    <section className="w-full bg-crier px-6 py-16 text-white md:px-14 md:py-24">
      <p className="font-mono text-xs text-criersoft">{story.kicker}</p>
      <h1 className="mt-5 max-w-5xl font-tight text-5xl font-extrabold leading-[1.02] tracking-[-0.05em] md:text-8xl">
        {words.map((w, i) =>
        <motion.span key={i} className="mr-[0.25em] inline-block" initial={reduce ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25, delay: Math.min(i * 0.05, 0.4), ease: EASE_OUT }}>
            {w}
          </motion.span>
        )}
      </h1>
      <div className="mt-12 grid gap-8 md:grid-cols-12">
        <p className="text-lg leading-relaxed text-white/85 md:col-span-4">{story.hook}</p>
        <img src={story.image} alt={story.imageAlt} className="aspect-[16/8] w-full rounded-[20px] object-cover md:col-span-8" />
      </div>
    </section>);

}