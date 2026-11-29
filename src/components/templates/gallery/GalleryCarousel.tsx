import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeftIcon, ArrowRightIcon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';
import { EASE_OUT } from '../../../utils/motion';

/** One big frame at a time with a counter and arrows. */
export function GalleryCarousel({ story }: TemplateProps) {
  const [i, setI] = useState(0);
  const n = story.photos.length;
  const p = story.photos[i];
  return (
    <section className="w-full bg-ink px-6 py-16 text-bone md:px-14 md:py-20">
      <div className="relative h-[460px] overflow-hidden rounded-[28px] md:h-[560px]">
        <AnimatePresence mode="wait">
          <motion.img key={p.src} src={p.src} alt={p.caption} initial={{ opacity: 0, scale: 1.02 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25, ease: EASE_OUT }} className="absolute inset-0 h-full w-full object-cover" />
        </AnimatePresence>
        <p className="absolute left-6 top-6 font-anton text-7xl leading-none text-white [text-shadow:0_4px_20px_rgba(0,0,0,0.4)]">{String(i + 1).padStart(2, '0')}<span className="text-3xl text-criersoft">/{String(n).padStart(2, '0')}</span></p>
      </div>
      <div className="mt-6 flex items-center justify-between gap-6">
        <p className="font-serif text-2xl italic">{p.caption}</p>
        <div className="flex shrink-0 gap-2">
          <button type="button" aria-label="Previous photo" onClick={() => setI((i - 1 + n) % n)} className="flex h-12 w-12 items-center justify-center rounded-full border border-line transition-colors hover:bg-char"><ArrowLeftIcon className="h-5 w-5" /></button>
          <button type="button" aria-label="Next photo" onClick={() => setI((i + 1) % n)} className="flex h-12 w-12 items-center justify-center rounded-full bg-crier text-white"><ArrowRightIcon className="h-5 w-5" /></button>
        </div>
      </div>
    </section>);

}