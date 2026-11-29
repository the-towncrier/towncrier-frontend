import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { TemplateProps } from '../../../types/aiStory';
import { ACCENTS } from '../../../utils/storyAccent';
import { portraitOr } from '../../../utils/placeholderImage';
import { EASE_OUT } from '../../../utils/motion';

/** Pick a person, read about them. One at a time keeps it focused. */
export function PeopleTabs({ story }: TemplateProps) {
  const a = ACCENTS[story.accent];
  const [i, setI] = useState(0);
  const p = story.people[i];
  return (
    <section className="w-full bg-paperwhite px-6 py-16 text-ink md:px-14 md:py-20">
      <div role="tablist" aria-label="People" className="flex flex-wrap gap-2">
        {story.people.map((x, k) =>
        <button key={x.name} type="button" role="tab" aria-selected={k === i} onClick={() => setI(k)} className={`whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-semibold transition-colors duration-150 ${k === i ? 'bg-ink text-bone' : 'bg-white text-stone hover:text-ink'}`}>
            {x.name}
          </button>
        )}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={p.name} role="tabpanel" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2, ease: EASE_OUT }} className="mt-10 grid items-center gap-10 md:grid-cols-12">
          {p.image ?
          <img src={p.image} alt="" className="h-[340px] w-full rounded-[28px] object-cover md:col-span-5" /> :

          <img src={portraitOr(p.image)} alt={p.name} className={`h-[340px] w-full rounded-[28px] object-cover md:col-span-5 ${a.bg}`} />
          }
          <div className="md:col-span-7">
            <p className={`font-mono text-xs ${a.onLight}`}>{p.role}</p>
            <h2 className="mt-2 font-tight text-5xl font-extrabold tracking-[-0.05em] md:text-6xl">{p.name}</h2>
            <p className="mt-4 max-w-md text-xl leading-relaxed text-stone">{p.line}</p>
          </div>
        </motion.div>
      </AnimatePresence>
    </section>);

}