import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { TemplateProps } from '../../../types/aiStory';

/** Starts in grey; colour floods in as you scroll past. */
export function ImageGrayToColor({ story }: TemplateProps) {
  const ref = useRef<HTMLElement>(null);
  const p = story.photos[0];
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] });
  const filter = useTransform(scrollYProgress, [0, 1], ['grayscale(1)', 'grayscale(0)']);
  return (
    <section ref={ref} className="w-full bg-paperwhite px-6 py-16 md:px-14 md:py-20">
      <motion.img src={p.src} alt={p.caption} style={{ filter }} className="h-[540px] w-full rounded-[24px] object-cover" />
      <p className="mt-4 text-stone">{p.caption}</p>
    </section>);

}