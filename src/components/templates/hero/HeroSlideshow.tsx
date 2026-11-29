import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { TemplateProps } from '../../../types/aiStory';

/** The gallery cycles slowly behind a fixed title. */
export function HeroSlideshow({ story }: TemplateProps) {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduce) return;
    const id = window.setInterval(() => setI((v) => (v + 1) % story.gallery.length), 3500);
    return () => window.clearInterval(id);
  }, [reduce, story.gallery.length]);
  return (
    <section className="relative flex min-h-[640px] w-full items-center overflow-hidden bg-ink text-white">
      <AnimatePresence>
        <motion.img key={i} src={story.gallery[i]} alt="" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} className="absolute inset-0 h-full w-full object-cover" />
      </AnimatePresence>
      <div className="absolute inset-0 bg-crierdeep/60" />
      <div className="relative px-6 md:px-14">
        <p className="font-mono text-xs text-criersoft">{story.place} · {story.period}</p>
        <h1 className="mt-4 max-w-4xl font-anton text-6xl uppercase leading-[0.88] md:text-[112px]">{story.title}</h1>
        <div className="mt-8 flex gap-2" role="tablist" aria-label="Background images">
          {story.gallery.map((_, k) =>
          <button key={k} type="button" role="tab" aria-selected={k === i} aria-label={`Image ${k + 1}`} onClick={() => setI(k)} className={`h-1.5 rounded-full transition-[width,background-color] duration-200 ${k === i ? 'w-10 bg-white' : 'w-5 bg-white/40'}`} />
          )}
        </div>
      </div>
    </section>);

}