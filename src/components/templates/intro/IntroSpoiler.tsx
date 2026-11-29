import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { EyeIcon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';
import { EASE_OUT } from '../../../utils/motion';

/** Hook first; the full summary hides behind a spoiler button. */
export function IntroSpoiler({ story }: TemplateProps) {
  const [open, setOpen] = useState(false);
  return (
    <section className="w-full bg-crierlight px-6 py-16 md:px-14 md:py-20">
      <p className="max-w-3xl font-serif text-4xl italic leading-tight text-ink md:text-5xl">{story.hook}</p>
      <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} className="mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-crier px-6 font-tight font-bold text-white">
        <EyeIcon className="h-4 w-4" /> {open ? 'Hide the summary' : 'Spoil it for me'}
      </button>
      <AnimatePresence initial={false}>
        {open &&
        <motion.p initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2, ease: EASE_OUT }} className="mt-6 max-w-2xl rounded-[20px] bg-white p-6 text-lg leading-relaxed text-ink">
            {story.summary}
          </motion.p>
        }
      </AnimatePresence>
    </section>);

}