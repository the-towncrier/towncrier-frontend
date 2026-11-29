import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeftIcon, ArrowRightIcon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';
import { ACCENTS } from '../../../utils/storyAccent';
import { EASE_OUT } from '../../../utils/motion';

/** One moment at a time, stepped by the reader. */
export function TimelineStepper({ story }: TemplateProps) {
  const a = ACCENTS[story.accent];
  const [i, setI] = useState(0);
  const e = story.timeline[i];
  const last = story.timeline.length - 1;
  return (
    <section className="grid w-full bg-char text-bone md:grid-cols-2">
      <img src={story.gallery[i % story.gallery.length]} alt="" className="h-[300px] w-full object-cover md:h-full md:min-h-[460px]" />
      <div className="flex flex-col px-6 py-12 md:px-14">
        <div className="flex gap-2" role="tablist" aria-label="Timeline steps">
          {story.timeline.map((t, k) =>
          <button key={t.year + t.title} type="button" role="tab" aria-selected={k === i} aria-label={t.year} onClick={() => setI(k)} className={`h-2 flex-1 rounded-full transition-colors duration-200 ${k <= i ? a.bg : 'bg-line'}`} />
          )}
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2, ease: EASE_OUT }} className="mt-12">
            <p className={`font-anton text-7xl leading-none md:text-8xl ${a.onDark}`}>{e.year}</p>
            <p className="mt-4 font-tight text-3xl font-bold tracking-tight">{e.title}</p>
            <p className="mt-3 max-w-md text-lg leading-relaxed text-bone/70">{e.body}</p>
          </motion.div>
        </AnimatePresence>
        <div className="mt-auto flex gap-3 pt-10">
          <button type="button" onClick={() => setI((k) => Math.max(0, k - 1))} disabled={i === 0} aria-label="Previous" className="flex h-12 w-12 items-center justify-center rounded-full border border-line disabled:opacity-30"><ArrowLeftIcon className="h-5 w-5" /></button>
          <button type="button" onClick={() => setI((k) => Math.min(last, k + 1))} disabled={i === last} className="inline-flex h-12 items-center gap-2 rounded-full bg-bone px-6 font-tight font-bold text-ink disabled:opacity-30">Next moment <ArrowRightIcon className="h-4 w-4" /></button>
        </div>
      </div>
    </section>);

}