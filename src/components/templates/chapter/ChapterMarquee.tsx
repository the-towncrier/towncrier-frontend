import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { TemplateProps } from '../../../types/aiStory';

/** The chapter title runs across the screen as a band. */
export function ChapterMarquee({ story }: TemplateProps) {
  const reduce = useReducedMotion();
  const i = Math.min(2, story.chapters.length - 1);
  const ch = story.chapters[i];
  const items = Array.from({ length: 8 }, () => ch.title);
  return (
    <section className="w-full overflow-hidden bg-white py-14 text-ink">
      <p className="px-6 font-mono text-xs text-crier md:px-14">Chapter {i + 1}</p>
      <div className="mt-4 border-y-2 border-ink py-3">
        <motion.div className="flex w-max gap-8 whitespace-nowrap font-anton text-6xl uppercase md:text-8xl" animate={reduce ? undefined : { x: ['0%', '-50%'] }} transition={{ duration: 24, ease: 'linear', repeat: Infinity }}>
          {items.map((t, k) => <span key={k} className={k % 2 ? 'text-crier' : ''}>{t} —</span>)}
        </motion.div>
      </div>
      <p className="mx-auto mt-6 max-w-xl px-6 text-center text-lg text-stone">{ch.body}</p>
    </section>);

}