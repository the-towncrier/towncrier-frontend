import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { TemplateProps } from '../../../types/aiStory';

/** A slow documentary pan across the image. */
export function ImageKenBurns({ story }: TemplateProps) {
  const reduce = useReducedMotion();
  const p = story.photos[0];
  return (
    <figure className="relative h-[560px] w-full overflow-hidden bg-ink">
      <motion.img src={p.src} alt={p.caption} className="absolute inset-0 h-full w-full object-cover" animate={reduce ? undefined : { scale: [1.05, 1.18], x: ['0%', '-3%'] }} transition={{ duration: 18, ease: 'linear', repeat: Infinity, repeatType: 'reverse' }} />
      <figcaption className="absolute inset-x-0 bottom-0 bg-ink/70 px-6 py-4 font-mono text-xs text-white md:px-14">{p.caption}</figcaption>
    </figure>);

}