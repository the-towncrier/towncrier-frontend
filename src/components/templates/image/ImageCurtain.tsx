import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { TemplateProps } from '../../../types/aiStory';
import { EASE_OUT } from '../../../utils/motion';

/** Two blue curtains part to reveal the picture. */
export function ImageCurtain({ story }: TemplateProps) {
  const [open, setOpen] = useState(false);
  return (
    <section className="w-full bg-ink px-6 py-16 md:px-14 md:py-20">
      <button type="button" onClick={() => setOpen((o) => !o)} aria-pressed={open} className="relative block h-[480px] w-full overflow-hidden rounded-[24px] md:h-[600px]">
        <img src={story.photos[0].src} alt={story.photos[0].caption} className="absolute inset-0 h-full w-full object-cover" />
        {[0, 1].map((side) =>
        <motion.span key={side} animate={{ x: open ? side ? '100%' : '-100%' : '0%' }} transition={{ duration: 0.3, ease: EASE_OUT }} className={`absolute inset-y-0 w-1/2 bg-crier ${side ? 'right-0' : 'left-0'}`} />
        )}
        {!open &&
        <span className="absolute inset-0 flex flex-col items-center justify-center text-white">
            <span className="font-anton text-6xl uppercase md:text-8xl">{story.short}</span>
            <span className="mt-4 rounded-full bg-white px-5 py-2 font-tight text-sm font-bold text-crier">Open the curtain</span>
          </span>
        }
      </button>
    </section>);

}