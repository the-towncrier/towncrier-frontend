import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { TemplateProps } from '../../../types/aiStory';
import { Gangan } from '../../mascot/Gangan';
import { EASE_OUT } from '../../../utils/motion';

/** Gangan tells facts in a chat; the reader asks for more. */
export function FactsGanganChat({ story }: TemplateProps) {
  const [n, setN] = useState(1);
  const done = n >= story.facts.length;
  return (
    <section className="w-full bg-crierlight px-6 py-16 md:px-14 md:py-20">
      <div className="mx-auto max-w-3xl">
        <div className="flex items-center gap-3">
          <Gangan mood={done ? 'excited' : 'happy'} size={72} trackCursor={false} label="" />
          <p className="font-tight text-lg font-bold text-crier">Gangan has facts.</p>
        </div>
        <ul className="mt-6 space-y-4">
          <AnimatePresence initial={false}>
            {story.facts.slice(0, n).map((f) =>
            <motion.li key={f.hook} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2, ease: EASE_OUT }} className="max-w-[85%] rounded-[24px] rounded-tl-[6px] bg-white p-5 text-ink shadow-[0_6px_20px_rgba(31,60,136,0.08)]">
                <p className="font-tight text-lg font-bold">{f.hook}</p>
                <p className="mt-1 text-stone">{f.reveal}</p>
              </motion.li>
            )}
          </AnimatePresence>
        </ul>
        <div className="mt-6 flex justify-end">
          <button type="button" disabled={done} onClick={() => setN((v) => v + 1)} className="rounded-[24px] rounded-br-[6px] bg-crier px-6 py-3 font-tight font-bold text-white disabled:opacity-50">
            {done ? 'That’s all I’ve got!' : 'No way. Another!'}
          </button>
        </div>
      </div>
    </section>);

}