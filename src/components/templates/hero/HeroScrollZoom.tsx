import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { TemplateProps } from '../../../types/aiStory';

/** The image pulls back as you scroll, revealing the title. */
export function HeroScrollZoom({ story }: TemplateProps) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const scale = useTransform(scrollYProgress, [0, 1], [1.25, 1]);
  return (
    <section ref={ref} className="relative h-[680px] w-full overflow-hidden bg-ink">
      <motion.img src={story.image} alt={story.imageAlt} style={reduce ? undefined : { scale }} className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-crierdeep/45" />
      <div className="relative flex h-full flex-col items-center justify-center px-6 text-center text-white">
        <p className="rounded-full bg-white/15 px-4 py-1.5 font-mono text-xs">{story.period}</p>
        <h1 className="mt-5 max-w-5xl font-anton text-6xl uppercase leading-[0.88] md:text-9xl">{story.short}</h1>
        <p className="mt-5 max-w-xl text-lg text-white/85">{story.title}</p>
      </div>
    </section>);

}