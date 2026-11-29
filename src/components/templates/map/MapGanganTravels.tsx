import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { TemplateProps } from '../../../types/aiStory';
import { Gangan } from '../../mascot/Gangan';
import { EASE_OUT } from '../../../utils/motion';
import { RouteMap } from '../kit/RouteMap';

/** Gangan hops between places as you tap them. For younger readers. */
export function MapGanganTravels({ story }: TemplateProps) {
  const [i, setI] = useState(0);
  const p = story.places[i];
  return (
    <section className="w-full bg-crierlight px-6 py-16 md:px-14 md:py-20">
      <div className="relative h-[440px] rounded-[28px] bg-white p-4">
        <RouteMap places={story.places} active={i} onPick={setI} className="h-full" />
        <motion.div className="pointer-events-none absolute -translate-x-1/2 -translate-y-full" animate={{ left: `calc(1rem + ${p.x}% * 0.95)`, top: `calc(1rem + ${p.y}% * 0.92)` }} transition={{ duration: 0.3, ease: EASE_OUT }}>
          <Gangan mood="excited" size={64} trackCursor={false} label="" />
        </motion.div>
      </div>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <p className="font-tight text-2xl font-bold text-ink">Gangan is in {p.name}! <span className="font-normal text-ink/75">{p.note}</span></p>
        <button type="button" onClick={() => setI((i + 1) % story.places.length)} className="h-12 rounded-full bg-crier px-6 font-tight font-bold text-white">Next hop</button>
      </div>
    </section>);

}