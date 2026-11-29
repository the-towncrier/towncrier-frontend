import React, { useRef } from 'react';
import { motion, useScroll } from 'framer-motion';
import { TemplateProps } from '../../../types/aiStory';

/** A sticky yellow progress bar fills as you read the section. */
export function ProseProgress({ story }: TemplateProps) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 20%', 'end 80%'] });
  return (
    <section ref={ref} className="relative w-full bg-white text-ink">
      <div className="sticky top-0 z-10 h-1.5 bg-crierlight"><motion.div style={{ scaleX: scrollYProgress }} className="h-full origin-left bg-crier" /></div>
      <div className="mx-auto max-w-2xl space-y-5 px-6 py-16 text-lg leading-[1.75] md:py-20">{story.body.map((p, i) => <p key={i}>{p}</p>)}</div>
    </section>);

}