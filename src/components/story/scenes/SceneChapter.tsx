import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { useSound } from '../../../contexts/SoundContext';
import { SCROLL_SPRING } from '../../../utils/motion';

interface SceneChapterProps {
  id: string;
  number: string;
  title: string;
  kicker?: string;
  image?: string;
  tone?: 'accent' | 'dark' | 'surface';
  imageClassName?: string;
}

export function SceneChapter({ id, number, title, kicker, image, tone = 'dark', imageClassName = '' }: SceneChapterProps) {
  const { cue } = useSound();
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const m = reduce ? 0 : 1;
  // Whole pass through the viewport, for a light background parallax.
  const { scrollYProgress: pass } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  // Entry only, for the text reveal.
  const { scrollYProgress: enter } = useScroll({ target: ref, offset: ['start end', 'start 0.35'] });
  const bgP = useSpring(pass, SCROLL_SPRING);
  const inP = useSpring(enter, SCROLL_SPRING);

  const imgY = useTransform(bgP, [0, 1], [`${-5 * m}%`, `${5 * m}%`]);
  const numY = useTransform(inP, [0, 1], [50 * m, 0]);
  const numOpacity = useTransform(inP, [0.1, 0.8], [0, 0.9]);
  const titleY = useTransform(inP, [0.2, 1], [36 * m, 0]);
  const titleOpacity = useTransform(inP, [0.2, 1], [0, 1]);

  const bg = tone === 'accent' ? 'bg-s-accent text-s-on-accent' : tone === 'surface' ? 'bg-s-surface text-s-fg' : 'bg-s-bg text-s-fg';

  return (
    <motion.section
      ref={ref}
      id={id}
      onViewportEnter={() => cue('whoosh')}
      viewport={{ amount: 0.6, once: true }}
      className={`relative flex min-h-[75vh] md:min-h-[90vh] scroll-mt-0 flex-col justify-center md:justify-end overflow-hidden px-5 pb-24 pt-20 sm:pb-28 sm:px-8 md:px-16 md:pb-20 ${bg}`}>
      
      {image &&
      <>
          <motion.img
            src={image}
            alt=""
            aria-hidden
            loading="lazy"
            decoding="async"
            onError={(e) => {
              (e.target as HTMLImageElement).src = '/images/festac/festac-durbar-hero.jpg';
            }}
            style={{ y: imgY, scale: 1.1 }}
            className={`absolute inset-0 h-full w-full object-cover ${imageClassName}`}
          />
        
          <div className="absolute inset-0 bg-black/55" />
        </>
      }
      <div className={`relative w-full ${image ? 'text-white' : ''}`}>
        <motion.span style={{ y: numY, opacity: numOpacity }} className="text-outline block font-display text-[18vw] sm:text-[14vw] md:text-[11vw] leading-[0.75] -mb-2 md:-mb-4 pointer-events-none">
          {number}
        </motion.span>
        <div className="mt-2 flex flex-col gap-2 md:gap-3">
          {kicker && <p className="font-mono text-xs sm:text-sm uppercase tracking-[0.25em] text-s-accent opacity-90">{kicker}</p>}
          <motion.h2 style={{ y: titleY, opacity: titleOpacity }} className="font-display text-4xl sm:text-6xl md:text-8xl lg:text-9xl leading-[0.92]">
            {title}
          </motion.h2>
        </div>
      </div>
    </motion.section>);

}