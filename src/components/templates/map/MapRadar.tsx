import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { TemplateProps } from '../../../types/aiStory';

/** One place, broadcast outward in the Towncrier ripple. */
export function MapRadar({ story }: TemplateProps) {
  const reduce = useReducedMotion();
  return (
    <section className="relative flex min-h-[560px] w-full items-center justify-center overflow-hidden bg-ink px-6 py-16 text-bone">
      {[1, 2, 3, 4, 5].map((k) =>
      <span key={k} className="absolute rounded-full border border-criersoft/40" style={{ width: k * 180, height: k * 180 }} aria-hidden />
      )}
      {!reduce &&
      <motion.span className="absolute h-[180px] w-[180px] rounded-full border-2 border-criersoft" animate={{ scale: [1, 5], opacity: [0.8, 0] }} transition={{ duration: 3, ease: 'easeOut', repeat: Infinity }} aria-hidden />
      }
      <div className="relative text-center">
        <span className="mx-auto block h-5 w-5 rounded-full bg-crier ring-8 ring-crier/30" />
        <p className="mt-6 font-mono text-sm text-criersoft">{story.coords}</p>
        <h2 className="mt-2 font-anton text-7xl uppercase leading-none md:text-9xl">{story.place}</h2>
        <p className="mx-auto mt-4 max-w-md text-bone/65">{story.hook}</p>
      </div>
    </section>);

}