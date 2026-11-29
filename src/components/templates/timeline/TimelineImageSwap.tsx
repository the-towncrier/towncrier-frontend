import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { TemplateProps } from '../../../types/aiStory';
import { EASE_OUT } from '../../../utils/motion';

/** A list of events; the image beside it changes with each one. */
export function TimelineImageSwap({ story }: TemplateProps) {
  const [i, setI] = useState(0);
  const photosList = story.photos?.length ? story.photos : [{ src: story.image, caption: story.title }];
  const img = photosList[i % photosList.length] || photosList[0];
  return (
    <section className="grid w-full bg-white text-ink md:grid-cols-2">
      <div className="relative h-[360px] overflow-hidden bg-crier md:h-auto">
        <AnimatePresence initial={false}>
          <motion.img key={img.src + i} src={img.src} alt={img.caption} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25, ease: EASE_OUT }} className="absolute inset-0 h-full w-full object-cover" />
        </AnimatePresence>
        <p className="absolute bottom-4 left-4 bg-crier px-3 py-1 font-anton text-3xl text-white">{story.timeline[i].year}</p>
      </div>
      <ol className="px-6 py-10 md:px-10">
        {story.timeline.map((e, k) =>
        <li key={e.year + e.title}>
            <button type="button" onMouseEnter={() => setI(k)} onFocus={() => setI(k)} onClick={() => setI(k)} className={`w-full border-b border-hair py-4 text-left transition-colors duration-150 ${k === i ? 'text-crier' : 'text-ink/50 hover:text-ink'}`}>
              <span className="font-mono text-xs">{e.year}</span>
              <span className="block font-tight text-xl font-bold">{e.title}</span>
              {k === i && <span className="mt-1 block text-stone">{e.body}</span>}
            </button>
          </li>
        )}
      </ol>
    </section>);

}