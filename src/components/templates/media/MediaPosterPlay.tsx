import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { TemplateProps } from '../../../types/aiStory';
import { EASE_OUT } from '../../../utils/motion';
import { storySlides, useSlideshow } from '../kit/useSlideshow';
import { SlideControls } from '../kit/SlideControls';

/** Full-bleed slides with the words on a blue band below. */
export function MediaPosterPlay({ story }: TemplateProps) {
  const slides = storySlides(story);
  const s = useSlideshow(slides.length);
  const cur = slides[s.i];
  return (
    <section aria-roledescription="slideshow" aria-label={story.media.title} className="w-full bg-crier text-white">
      <div className="relative h-[460px] w-full overflow-hidden bg-crierdeep md:h-[540px]">
        <AnimatePresence initial={false}>
          <motion.img key={s.i} src={cur.image} alt={cur.alt} initial={{ opacity: 0, scale: 1.02 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3, ease: EASE_OUT }} className="absolute inset-0 h-full w-full object-cover" />
        </AnimatePresence>
      </div>
      <div className="grid gap-6 px-6 py-10 md:grid-cols-12 md:px-14">
        <div aria-live={s.playing ? 'off' : 'polite'} className="md:col-span-8">
          <h3 className="font-anton text-5xl uppercase leading-[0.95] md:text-6xl">{cur.title}</h3>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/85">{cur.text}</p>
        </div>
        <div className="md:col-span-4 md:self-end md:justify-self-end"><SlideControls tone="dark" i={s.i} count={slides.length} playing={s.playing} onPrev={s.prev} onNext={s.next} onToggle={s.toggle} onGo={s.go} /></div>
      </div>
    </section>);

}