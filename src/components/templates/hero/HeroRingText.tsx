import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { TemplateProps } from '../../../types/aiStory';

/** A round crop with the title circling it like a seal. */
export function HeroRingText({ story }: TemplateProps) {
  const reduce = useReducedMotion();
  const ring = `${story.short} · ${story.place} · ${story.period} · `.toUpperCase();
  return (
    <section className="grid w-full items-center gap-12 bg-crier px-6 py-16 text-white md:grid-cols-2 md:px-14 md:py-20">
      <div className="relative mx-auto aspect-square w-full max-w-[420px]">
        <motion.svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full" animate={reduce ? undefined : { rotate: 360 }} transition={{ duration: 40, ease: 'linear', repeat: Infinity }} aria-hidden>
          <defs><path id={`ring-${story.id}`} d="M100,100 m-88,0 a88,88 0 1,1 176,0 a88,88 0 1,1 -176,0" /></defs>
          <text fill="#ffd23d" fontSize="11" fontFamily="JetBrains Mono" letterSpacing="3"><textPath href={`#ring-${story.id}`}>{ring.repeat(2)}</textPath></text>
        </motion.svg>
        <img src={story.image} alt={story.imageAlt} className="absolute inset-[16%] h-[68%] w-[68%] rounded-full object-cover" />
      </div>
      <div>
        <h1 className="font-anton text-6xl uppercase leading-[0.88] md:text-8xl">{story.title}</h1>
        <p className="mt-5 max-w-md text-lg text-white/85">{story.hook}</p>
      </div>
    </section>);

}