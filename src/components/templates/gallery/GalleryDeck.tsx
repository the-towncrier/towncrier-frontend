import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { TemplateProps } from '../../../types/aiStory';
import { EASE_OUT } from '../../../utils/motion';

/** A pile of prints; tap the top one to send it to the back. */
export function GalleryDeck({ story }: TemplateProps) {
  const [order, setOrder] = useState(story.photos.map((_, i) => i));
  const top = story.photos[order[0]];
  return (
    <section className="grid w-full items-center gap-12 bg-paperwhite px-6 py-16 text-ink md:grid-cols-2 md:px-14 md:py-24">
      <div>
        <p className="font-mono text-xs text-crier">Shuffle the archive</p>
        <h2 className="mt-3 font-anton text-6xl uppercase leading-[0.88] md:text-8xl">Pick up<br />a print.</h2>
        <p className="mt-6 max-w-sm font-serif text-2xl italic leading-snug">{top.caption}</p>
        <p className="mt-4 font-mono text-xs text-stone">{order[0] + 1} of {story.photos.length} · tap the photo</p>
      </div>
      <button type="button" onClick={() => setOrder(([f, ...r]) => [...r, f])} className="relative mx-auto h-[420px] w-full max-w-[380px]" aria-label="Next print">
        {order.slice(0, 4).reverse().map((idx, k, arr) => {
          const depth = arr.length - 1 - k;
          return (
            <motion.div key={idx} layout animate={{ rotate: [-2, 4, -5, 3][idx % 4] + depth * 1.5, y: depth * 10, scale: 1 - depth * 0.03 }} transition={{ duration: 0.25, ease: EASE_OUT }} className="absolute inset-0 bg-white p-3 pb-12 shadow-[0_20px_40px_rgba(15,19,28,0.18)]">
              <img src={story.photos[idx].src} alt="" className="h-full w-full object-cover" />
            </motion.div>);

        })}
      </button>
    </section>);

}