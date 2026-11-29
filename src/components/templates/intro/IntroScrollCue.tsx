import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDownIcon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';

/** Big hook, small summary, and a nudge to scroll. */
export function IntroScrollCue({ story }: TemplateProps) {
  const reduce = useReducedMotion();
  return (
    <section className="flex min-h-[520px] w-full flex-col items-center justify-center bg-ink px-6 py-16 text-center text-bone">
      <p className="max-w-4xl font-serif text-4xl italic leading-tight md:text-6xl">{story.hook}</p>
      <p className="mt-6 max-w-xl text-bone/65">{story.summary}</p>
      <motion.span animate={reduce ? undefined : { y: [0, 8, 0] }} transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }} className="mt-12 flex h-14 w-14 items-center justify-center rounded-full bg-crier text-white">
        <ArrowDownIcon className="h-6 w-6" />
      </motion.span>
      <p className="mt-3 font-mono text-xs text-criersoft">{story.chapters.length} chapters ahead</p>
    </section>);

}