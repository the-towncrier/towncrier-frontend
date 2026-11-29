import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDownIcon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';
import { EASE_OUT } from '../../../utils/motion';

/** Years as rows; open one for the detail. */
export function TimelineAccordion({ story }: TemplateProps) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="w-full bg-white px-6 py-16 text-ink md:px-14 md:py-20">
      <ul className="border-t-2 border-ink">
        {story.timeline.map((e, i) => {
          const on = open === i;
          return (
            <li key={e.year + e.title} className="border-b border-hair">
              <button type="button" aria-expanded={on} onClick={() => setOpen(on ? null : i)} className="grid w-full grid-cols-[110px_1fr_auto] items-center gap-4 py-5 text-left md:grid-cols-[200px_1fr_auto]">
                <span className={`font-anton text-4xl md:text-5xl ${on ? 'text-crier' : 'text-ink/30'}`}>{e.year}</span>
                <span className="font-tight text-xl font-bold">{e.title}</span>
                <ChevronDownIcon className={`h-5 w-5 transition-transform duration-200 ${on ? 'rotate-180' : ''}`} />
              </button>
              <AnimatePresence initial={false}>
                {on &&
                <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2, ease: EASE_OUT }} className="overflow-hidden pb-5 text-lg text-stone md:pl-[216px]">
                    {e.body}
                  </motion.p>
                }
              </AnimatePresence>
            </li>);

        })}
      </ul>
    </section>);

}