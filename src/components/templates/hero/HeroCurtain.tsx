import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { TemplateProps } from '../../../types/aiStory';
import { EASE_OUT } from '../../../utils/motion';

/** A blue panel slides off the image once it comes into view. */
export function HeroCurtain({ story }: TemplateProps) {
  const reduce = useReducedMotion();
  return (
    <section className="grid w-full gap-10 bg-white px-6 py-14 text-ink md:grid-cols-12 md:px-14 md:py-20">
      <div className="md:col-span-5 md:self-center">
        <p className="font-mono text-xs text-crier">{story.kicker}</p>
        <h1 className="mt-4 font-tight text-5xl font-extrabold leading-[1] tracking-[-0.05em] md:text-6xl">{story.title}</h1>
        <p className="mt-6 text-lg leading-relaxed text-ink/75">{story.hook}</p>
      </div>
      <div className="relative overflow-hidden rounded-[24px] md:col-span-7">
        <img src={story.image} alt={story.imageAlt} className="aspect-[4/3] w-full object-cover" />
        {!reduce &&
        <motion.span aria-hidden className="absolute inset-0 origin-right bg-crier" initial={{ scaleX: 1 }} whileInView={{ scaleX: 0 }} viewport={{ once: true, amount: 0.5 }} transition={{ duration: 0.3, ease: EASE_OUT }} />
        }
      </div>
    </section>);

}