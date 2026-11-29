import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { TemplateProps } from '../../../types/aiStory';

/** Scrolling down moves the row of images sideways. */
export function GalleryHorizontalScroll({ story }: TemplateProps) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const x = useTransform(scrollYProgress, [0, 1], ['5%', '-45%']);
  return (
    <section ref={ref} className="w-full overflow-hidden bg-crier py-16 md:py-20">
      <h2 className="px-6 font-anton text-5xl uppercase text-white md:px-14 md:text-7xl">In pictures</h2>
      <motion.ul style={reduce ? undefined : { x }} className={`mt-8 flex w-max gap-4 px-6 ${reduce ? 'overflow-x-auto' : ''}`}>
        {story.photos.map((p) =>
        <li key={p.src} className="w-[360px] shrink-0">
            <img src={p.src} alt={p.caption} className="h-[260px] w-full rounded-[20px] object-cover" />
            <p className="mt-2 text-sm text-white/80">{p.caption}</p>
          </li>
        )}
      </motion.ul>
    </section>);

}