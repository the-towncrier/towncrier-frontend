import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { TemplateProps } from '../../../types/aiStory';
import { EASE_OUT } from '../../../utils/motion';

/** A deck you swipe away, card by card. */
export function FactsSwipe({ story }: TemplateProps) {
  const [i, setI] = useState(0);
  const next = () => setI((v) => (v + 1) % story.facts.length);
  return (
    <section className="grid w-full items-center gap-10 bg-bone px-6 py-16 text-ink md:grid-cols-2 md:px-14 md:py-20">
      <div>
        <h2 className="font-anton text-6xl uppercase leading-[0.88] md:text-8xl">Swipe<br /><span className="text-crier">the facts.</span></h2>
        <p className="mt-4 text-stone">Drag a card sideways, or tap it.</p>
      </div>
      <div className="relative mx-auto h-[340px] w-full max-w-[400px]">
        {[2, 1].map((d) =>
        <div key={d} className="absolute inset-0 rounded-[28px] bg-crier" style={{ transform: `translateY(${d * 12}px) scale(${1 - d * 0.04})`, opacity: 1 - d * 0.35 }} />
        )}
        <AnimatePresence mode="popLayout">
          <motion.button
            key={i}
            type="button"
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            onDragEnd={(_, info) => Math.abs(info.offset.x) > 100 && next()}
            onClick={next}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, x: 200, rotate: 8 }}
            transition={{ duration: 0.25, ease: EASE_OUT }}
            className="absolute inset-0 flex cursor-grab flex-col rounded-[28px] bg-white p-8 text-left shadow-[0_20px_50px_rgba(31,60,136,0.2)] active:cursor-grabbing">
            
            <span className="font-mono text-xs text-crier">{i + 1} / {story.facts.length}</span>
            <span className="mt-4 font-tight text-3xl font-extrabold leading-tight tracking-[-0.04em]">{story.facts[i].hook}</span>
            <span className="mt-auto text-lg text-stone">{story.facts[i].reveal}</span>
          </motion.button>
        </AnimatePresence>
      </div>
    </section>);

}