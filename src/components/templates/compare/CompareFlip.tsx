import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { RefreshCwIcon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';
import { EASE_OUT } from '../../../utils/motion';

/** A card with then on the front and now on the back. */
export function CompareFlip({ story }: TemplateProps) {
  const c = story.compare;
  const [flip, setFlip] = useState(false);
  const face = (s: typeof c.then, back: boolean) =>
  <span className={`absolute inset-0 overflow-hidden rounded-[28px] [backface-visibility:hidden] ${back ? '[transform:rotateY(180deg)]' : ''}`}>
      <img src={s.image} alt={s.caption} className="h-full w-full object-cover" />
      <span className="absolute bottom-0 left-0 right-0 bg-ink/75 p-5 text-left text-white"><span className="font-anton text-4xl">{s.year}</span><span className="block text-sm text-white/80">{s.caption}</span></span>
    </span>;

  return (
    <section className="flex w-full flex-col items-center bg-crierlight px-6 py-16 md:py-20">
      <h2 className="text-center font-anton text-5xl uppercase leading-none text-ink md:text-7xl">Flip through time</h2>
      <div className="mt-8 h-[460px] w-full max-w-[560px] [perspective:1400px]">
        <motion.button type="button" onClick={() => setFlip((f) => !f)} animate={{ rotateY: flip ? 180 : 0 }} transition={{ duration: 0.3, ease: EASE_OUT }} className="relative h-full w-full [transform-style:preserve-3d]" aria-label="Flip between then and now">
          {face(c.then, false)}
          {face(c.now, true)}
        </motion.button>
      </div>
      <p className="mt-4 inline-flex items-center gap-2 font-mono text-xs text-ink/70"><RefreshCwIcon className="h-4 w-4" /> Tap the card</p>
    </section>);

}