import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeftIcon, ArrowRightIcon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';
import { EASE_OUT } from '../../../utils/motion';

/** One flashcard at a time. Tap to flip, arrows to move. */
export function GlossaryFlashcards({ story }: TemplateProps) {
  const [i, setI] = useState(0);
  const [flip, setFlip] = useState(false);
  const n = story.terms.length;
  const t = story.terms[i];
  const go = (d: number) => {setFlip(false);setI((i + d + n) % n);};
  return (
    <section className="flex w-full flex-col items-center bg-ink px-6 py-16 text-bone md:py-20">
      <p className="font-mono text-xs text-criersoft">Card {i + 1} of {n}</p>
      <div className="mt-6 h-[300px] w-full max-w-[520px] [perspective:1200px]">
        <motion.button type="button" onClick={() => setFlip((f) => !f)} animate={{ rotateY: flip ? 180 : 0 }} transition={{ duration: 0.3, ease: EASE_OUT }} className="relative h-full w-full [transform-style:preserve-3d]" aria-label={flip ? t.meaning : `${t.term}. Tap to flip.`}>
          <span className="absolute inset-0 flex items-center justify-center rounded-[28px] bg-crier p-8 font-anton text-6xl uppercase text-white [backface-visibility:hidden]">{t.term}</span>
          <span className="absolute inset-0 flex items-center justify-center rounded-[28px] bg-white p-8 text-center font-tight text-2xl font-bold text-ink [backface-visibility:hidden] [transform:rotateY(180deg)]">{t.meaning}</span>
        </motion.button>
      </div>
      <div className="mt-6 flex gap-3">
        <button type="button" onClick={() => go(-1)} aria-label="Previous" className="flex h-12 w-12 items-center justify-center rounded-full border border-line"><ArrowLeftIcon className="h-5 w-5" /></button>
        <button type="button" onClick={() => go(1)} aria-label="Next" className="flex h-12 w-12 items-center justify-center rounded-full bg-crier text-white"><ArrowRightIcon className="h-5 w-5" /></button>
      </div>
    </section>);

}