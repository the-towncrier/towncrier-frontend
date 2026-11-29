import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PlusIcon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';
import { EASE_OUT } from '../../../utils/motion';

/** Hooks as questions; open one to get the answer. */
export function FactsAccordion({ story }: TemplateProps) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="grid w-full gap-10 bg-ink px-6 py-16 text-bone md:grid-cols-12 md:px-14 md:py-20">
      <h2 className="font-anton text-6xl uppercase leading-[0.88] text-criersoft md:col-span-4 md:text-7xl">Did you<br />know?</h2>
      <ul className="border-t border-line md:col-span-8">
        {story.facts.map((f, i) => {
          const on = open === i;
          return (
            <li key={f.hook} className="border-b border-line">
              <button type="button" aria-expanded={on} onClick={() => setOpen(on ? null : i)} className="flex w-full items-center justify-between gap-6 py-6 text-left">
                <span className="font-tight text-2xl font-bold tracking-tight">{f.hook}</span>
                <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-[transform,background-color] duration-200 ${on ? 'rotate-45 bg-crier' : 'bg-char'}`}><PlusIcon className="h-5 w-5" /></span>
              </button>
              <AnimatePresence initial={false}>
                {on &&
                <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2, ease: EASE_OUT }} className="overflow-hidden pb-6 text-lg text-bone/70">
                    {f.reveal}
                  </motion.p>
                }
              </AnimatePresence>
            </li>);

        })}
      </ul>
    </section>);

}