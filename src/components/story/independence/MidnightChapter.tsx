import { useRef } from 'react';
import { motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion';
import { IMG } from '../../../data/independence';
import { useSound } from '../../../contexts/SoundContext';

export function MidnightChapter() {
  const ref = useRef<HTMLDivElement>(null);
  const rang = useRef(false);
  const { cue } = useSound();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] });

  const crowd = useTransform(p, [0, 0.3, 0.4], [0.7, 0.7, 0]);
  const s1 = useTransform(p, [0, 0.06, 0.26, 0.34], [0, 1, 1, 0]);
  const s2 = useTransform(p, [0.38, 0.44, 0.56, 0.62], [0, 1, 1, 0]);
  const flag = useTransform(p, [0.64, 0.8], [0, 1]);
  const flagScale = useTransform(p, [0.64, 1], [1.1, 1]);
  const s3 = useTransform(p, [0.74, 0.84], [0, 1]);

  useMotionValueEvent(p, 'change', (v) => {
    if (v > 0.66 && !rang.current) {
      rang.current = true;
      cue('bell');
    }
    if (v < 0.5) rang.current = false;
  });

  return (
    <section id="midnight" className="bg-black text-white">
      <div ref={ref} className="relative h-[340vh]">
        <div className="sticky top-0 h-screen overflow-hidden">
          <motion.img src={IMG.hero} alt="" aria-hidden style={{ opacity: crowd }} className="archival absolute inset-0 h-full w-full object-cover" />
          <motion.img src={IMG.flag} alt="The new flag of Nigeria rising on a floodlit flagpole at midnight" style={{ opacity: flag, scale: flagScale }} className="absolute inset-0 h-full w-full object-cover object-top" />
          <div className="absolute inset-0 bg-black/35" />

          <motion.div style={{ opacity: s1 }} className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
            <p className="font-display text-[22vw] leading-none md:text-[16vw]">11:59</p>
            <p className="mt-2 font-mono text-[11px] sm:text-xs uppercase tracking-[0.25em] sm:tracking-[0.3em] text-white/75">The floodlights dim</p>
          </motion.div>

          <motion.div style={{ opacity: s2 }} className="absolute inset-0 flex items-center justify-center px-4 sm:px-6 text-center">
            <p className="max-w-4xl font-display text-3xl sm:text-6xl leading-[0.95] md:text-8xl">In the dark, the Union Jack comes down.</p>
          </motion.div>

          <motion.div style={{ opacity: s3 }} className="absolute inset-x-0 bottom-0 px-4 pb-20 sm:px-6 sm:pb-24 md:px-16">
            <div aria-hidden className="mb-4 sm:mb-5 flex h-2.5 sm:h-3 w-24 sm:w-28">
              <span className="flex-1 bg-naija" />
              <span className="flex-1 bg-white" />
              <span className="flex-1 bg-naija" />
            </div>
            <p className="font-display text-[18vw] leading-none md:text-[12vw]">00:00</p>
            <p className="mt-2 text-lg sm:text-xl md:text-2xl">Lights on. Green-white-green. A country.</p>
          </motion.div>
        </div>
      </div>
    </section>);

}