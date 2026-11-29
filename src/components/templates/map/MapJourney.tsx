import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRightIcon, RotateCcwIcon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';
import { RouteMap } from '../kit/RouteMap';
import { EASE_OUT } from '../../../utils/motion';

/** Travel the route stop by stop. */
export function MapJourney({ story }: TemplateProps) {
  const [i, setI] = useState(0);
  const last = story.places.length - 1;
  const p = story.places[i];
  return (
    <section className="relative w-full overflow-hidden bg-ink px-6 py-16 text-bone md:px-14 md:py-20">
      <RouteMap places={story.places.slice(0, i + 1)} active={i} line="#9db4f0" dot="#9db4f0" grid="#2c3342" label="#f1f2f4" className="h-[420px] md:h-[480px]" />
      <div className="absolute bottom-8 left-6 max-w-sm rounded-[24px] bg-bone p-6 text-ink md:bottom-12 md:left-14">
        <p className="font-mono text-xs text-crier">Stop {i + 1} of {last + 1}</p>
        <AnimatePresence mode="wait">
          <motion.div key={p.name} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2, ease: EASE_OUT }}>
            <p className="mt-1 font-anton text-5xl uppercase leading-none">{p.name}</p>
            <p className="mt-2 text-stone">{p.note}</p>
          </motion.div>
        </AnimatePresence>
        <button type="button" onClick={() => setI(i === last ? 0 : i + 1)} className="mt-5 inline-flex h-11 items-center gap-2 rounded-full bg-crier px-5 font-tight text-sm font-bold text-white">
          {i === last ? <><RotateCcwIcon className="h-4 w-4" /> Start again</> : <>Travel on <ArrowRightIcon className="h-4 w-4" /></>}
        </button>
      </div>
    </section>);

}