import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { TemplateProps } from '../../../types/aiStory';
import { SCROLL_SPRING } from '../../../utils/motion';

/** The image drifts slower than the page as you scroll; the title card stays crisp. */
export function HeroParallax({ story }: TemplateProps) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useSpring(useTransform(scrollYProgress, [0, 1], ['0%', '18%']), SCROLL_SPRING);
  return (
    <section ref={ref} className="relative flex w-full items-end overflow-hidden bg-crierdeep px-6 py-14 md:min-h-[640px] md:px-14">
      <motion.img src={story.image} alt={story.imageAlt} style={reduce ? undefined : { y }} className="absolute inset-0 h-[120%] w-full object-cover" />
      <div className="relative mt-56 max-w-xl rounded-[24px] bg-white p-8 text-ink md:mt-0 md:p-10">
        <p className="font-mono text-xs text-crier">{story.kicker}</p>
        <h1 className="mt-3 font-tight text-4xl font-extrabold leading-[1.02] tracking-[-0.05em] md:text-5xl">{story.title}</h1>
        <p className="mt-4 leading-relaxed text-ink/75">{story.hook}</p>
      </div>
    </section>);

}