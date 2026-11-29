import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ChevronDownIcon } from 'lucide-react';
import { IMG } from '../../../data/independence';

export function StoryHero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.15]);
  const fade = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section id="hero" ref={ref} className="grain relative h-screen min-h-[640px] w-full overflow-hidden bg-black">
      <motion.img
        src={IMG.hero}
        alt="A vast crowd gathered under floodlights at the Lagos Race Course as fireworks burst overhead"
        style={{ scale }}
        className="archival absolute inset-0 h-full w-full object-cover" />
      
      <div className="absolute inset-0 bg-black/50" />

      <motion.div style={{ opacity: fade }} className="relative flex h-full flex-col justify-between px-4 pb-8 pt-20 sm:px-6 sm:pb-10 sm:pt-24 md:px-12">
        <p className="text-[11px] sm:text-xs uppercase tracking-[0.2em] sm:tracking-[0.25em] text-bone/80">Lagos Race Course · 30 September 1960 · 11:59 PM</p>

        <div>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
            className="font-display text-[17vw] sm:text-[15vw] uppercase leading-[0.82] text-bone md:text-[13vw]">
            
            October 1,
            <br />
            1960
          </motion.h1>
          <div className="mt-4 sm:mt-6 flex flex-col gap-4 sm:gap-6 md:flex-row md:items-end md:justify-between">
            <p className="max-w-xl font-serif text-2xl sm:text-3xl md:text-4xl leading-tight text-bone">
              The Night Nigeria <em>Became Independent</em>
            </p>
            <p className="text-xs sm:text-sm text-bone/75">18 minute experience · Photographs · Narration · Maps · Timeline</p>
          </div>
        </div>

        <a href="#before" className="flex items-center gap-2 self-start text-sm text-bone/80 transition-colors hover:text-bone">
          <ChevronDownIcon className="h-4 w-4" /> Scroll to enter the story
        </a>
      </motion.div>
    </section>);

}