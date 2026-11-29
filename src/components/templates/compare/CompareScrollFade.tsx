import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { TemplateProps } from '../../../types/aiStory';

/** Scrolling crossfades the past into the present. */
export function CompareScrollFade({ story }: TemplateProps) {
  const c = story.compare;
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const op = useTransform(scrollYProgress, [0.2, 0.8], [0, 1]);
  const yearThen = useTransform(scrollYProgress, [0.2, 0.5], [1, 0]);
  const yearNow = useTransform(scrollYProgress, [0.5, 0.8], [0, 1]);
  return (
    <section ref={ref} className="relative h-[180vh] w-full bg-ink">
      <div className="sticky top-0 h-screen max-h-[720px] overflow-hidden">
        <img src={c.then.image} alt={c.then.caption} className="absolute inset-0 h-full w-full object-cover" />
        <motion.img src={c.now.image} alt={c.now.caption} style={{ opacity: op }} className="absolute inset-0 h-full w-full object-cover" />
        <motion.p style={{ opacity: yearThen }} className="absolute bottom-8 left-8 font-anton text-8xl text-white">{c.then.year}</motion.p>
        <motion.p style={{ opacity: yearNow }} className="absolute bottom-8 left-8 font-anton text-8xl text-tc-sun">{c.now.year}</motion.p>
      </div>
    </section>);

}