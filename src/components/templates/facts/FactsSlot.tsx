import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { TemplateProps } from '../../../types/aiStory';
import { EASE_OUT } from '../../../utils/motion';

/** Pull the lever for a random fact. */
export function FactsSlot({ story }: TemplateProps) {
  const [i, setI] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const timer = useRef<number>();
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const spin = () => {
    if (spinning) return;
    setSpinning(true);
    let n = 0;
    const tick = () => {
      setI((v) => (v + 1) % story.facts.length);
      n += 1;
      if (n < 8 + Math.floor(Math.random() * story.facts.length)) timer.current = window.setTimeout(tick, 60 + n * 12);else
      setSpinning(false);
    };
    tick();
  };
  const f = story.facts[i];
  return (
    <section className="w-full bg-crierdeep px-6 py-16 md:px-14 md:py-20">
      <div className="mx-auto max-w-3xl rounded-[32px] bg-criersoft p-4 shadow-[0_30px_60px_rgba(0,0,0,0.35)]">
        <p className="py-2 text-center font-anton text-3xl uppercase text-ink">Fact machine</p>
        <div className="min-h-[220px] overflow-hidden rounded-[22px] bg-white p-8 text-center">
          <AnimatePresence mode="wait">
            <motion.div key={i} initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -30, opacity: 0 }} transition={{ duration: spinning ? 0.06 : 0.2, ease: EASE_OUT }}>
              <p className="font-tight text-3xl font-extrabold leading-tight tracking-[-0.04em] text-ink">{f.hook}</p>
              {!spinning && <p className="mt-3 text-lg text-stone">{f.reveal}</p>}
            </motion.div>
          </AnimatePresence>
        </div>
        <button type="button" onClick={spin} disabled={spinning} className="mt-4 h-14 w-full rounded-full bg-crier font-tight text-lg font-bold text-white transition-transform duration-150 active:scale-[0.98] disabled:opacity-70">{spinning ? 'Spinning…' : 'Pull the lever'}</button>
      </div>
    </section>);

}