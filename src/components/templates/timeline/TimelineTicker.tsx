import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { TemplateProps } from '../../../types/aiStory';

/** The whole timeline as a looping news ticker, with the span above. */
export function TimelineTicker({ story }: TemplateProps) {
  const reduce = useReducedMotion();
  const first = story.timeline[0];
  const last = story.timeline[story.timeline.length - 1];
  const items = [...story.timeline, ...story.timeline];
  return (
    <section className="w-full overflow-hidden bg-white text-ink">
      <div className="flex flex-wrap items-end justify-between gap-4 px-6 py-14 md:px-14">
        <p className="font-anton text-7xl leading-none text-crier md:text-9xl">{first.year}<span className="text-ink/20">–</span>{last.year}</p>
        <p className="max-w-xs text-stone">{story.timeline.length} moments, one story.</p>
      </div>
      <div className="bg-crier py-5 text-white">
        <motion.div className="flex w-max gap-12 whitespace-nowrap" animate={reduce ? undefined : { x: ['0%', '-50%'] }} transition={{ duration: 28, ease: 'linear', repeat: Infinity }}>
          {items.map((e, i) =>
          <span key={i} className="font-tight text-xl"><span className="font-anton text-tc-sun">{e.year}</span> {e.title}</span>
          )}
        </motion.div>
      </div>
    </section>);

}