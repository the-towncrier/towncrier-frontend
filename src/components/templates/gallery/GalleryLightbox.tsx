import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { XIcon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';
import { EASE_OUT } from '../../../utils/motion';

/** An even grid; tap any frame to open it full screen. */
export function GalleryLightbox({ story }: TemplateProps) {
  const [open, setOpen] = useState<number | null>(null);
  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);
  const p = open !== null ? story.photos[open] : null;
  return (
    <section className="w-full bg-crierlight px-6 py-16 text-ink md:px-14 md:py-20">
      <h2 className="font-tight text-4xl font-extrabold tracking-[-0.05em] text-crier md:text-5xl">The photo desk</h2>
      <p className="mt-2 text-stone">Tap any frame to look closer.</p>
      <ul className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3">
        {story.photos.map((ph, i) =>
        <li key={ph.src}>
            <button type="button" onClick={() => setOpen(i)} className="group block w-full overflow-hidden rounded-[18px] focus:outline-none focus-visible:ring-4 focus-visible:ring-crier">
              <img src={ph.src} alt={ph.caption} className="aspect-[4/3] w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04]" />
            </button>
          </li>
        )}
      </ul>
      <AnimatePresence>
        {p &&
        <motion.div role="dialog" aria-modal aria-label={p.caption} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2, ease: EASE_OUT }} className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-ink/95 p-6" onClick={() => setOpen(null)}>
            <motion.img src={p.src} alt={p.caption} initial={{ scale: 0.96 }} animate={{ scale: 1 }} transition={{ duration: 0.25, ease: EASE_OUT }} className="max-h-[78vh] max-w-full object-contain" />
            <p className="mt-4 font-serif text-xl italic text-bone">{p.caption}</p>
            <button type="button" aria-label="Close" className="absolute right-6 top-6 flex h-11 w-11 items-center justify-center rounded-full bg-bone text-ink"><XIcon className="h-5 w-5" /></button>
          </motion.div>
        }
      </AnimatePresence>
    </section>);

}