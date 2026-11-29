import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { festacPads } from '../../../data/festac';
import { useSound } from '../../../contexts/SoundContext';

// Local fast-loading authentic instrument and crowd photos
const PAD_IMAGES: Record<string, string> = {
  'Talking drum': '/images/instruments/talking-drum.jpg',
  'Agogo bell':   '/images/instruments/agogo-bell.jpg',
  'Shekere':      '/images/instruments/shekere.jpg',
  'Crowd swell':  '/images/independence/lagos-celebrates-1960.jpg',
};

export function FestacPads() {
  const { cue, enabled } = useSound();
  const [hit, setHit] = useState<string | null>(null);

  const play = (label: string, id: (typeof festacPads)[number]['cue']) => {
    cue(id);
    setHit(label);
    window.setTimeout(() => setHit(null), 400);
  };

  return (
    <section className="bg-black px-3 py-10 text-white sm:px-6 sm:py-16 md:px-16 md:py-28">
      <div className="mx-auto max-w-[1400px]">
        <h2 className="font-display text-4xl leading-none sm:text-6xl md:text-8xl">Make some noise.</h2>
        <p className="mt-3 text-xs sm:text-sm text-white/60">
          {enabled ? 'Tap the pads. This is what the streets sounded like. Roughly.' : 'Turn sound on, then tap the pads.'}
        </p>
        <div className="mt-8 sm:mt-12 grid grid-cols-2 gap-2 sm:gap-3 md:grid-cols-4">
          {festacPads.map((p) => {
            const isHit = hit === p.label;
            const imgSrc = PAD_IMAGES[p.label];
            return (
              <motion.button
                key={p.label}
                type="button"
                onClick={() => play(p.label, p.cue)}
                animate={{ scale: isHit ? 0.94 : 1 }}
                transition={{ duration: 0.12, ease: 'easeOut' }}
                className="relative flex aspect-square flex-col justify-between overflow-hidden rounded-[20px] sm:rounded-[24px] p-4 sm:p-6 text-left"
                style={{ backgroundColor: p.color }}>

                {/* Instrument image background */}
                {imgSrc && (
                  <>
                    <img
                      src={imgSrc}
                      alt={p.label}
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/20" />
                  </>
                )}

                {/* Hit ripple overlay */}
                <AnimatePresence>
                  {isHit && (
                    <motion.div
                      initial={{ opacity: 0.7, scale: 0.5 }}
                      animate={{ opacity: 0, scale: 2 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.35, ease: 'easeOut' }}
                      className="pointer-events-none absolute inset-0 rounded-[20px] sm:rounded-[24px] bg-white/50 backdrop-invert"
                    />
                  )}
                </AnimatePresence>

                <div className="relative z-10 flex items-center justify-between">
                  <span className="rounded-full bg-white/20 px-2 py-0.5 font-mono text-[9px] sm:text-[10px] uppercase tracking-widest text-white backdrop-blur">
                    Pad
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-white/60">
                    {p.cue}
                  </span>
                </div>
                <span className="relative z-10 font-display text-2xl sm:text-3xl leading-tight text-white drop-shadow-md md:text-5xl">
                  {p.label}
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>);

}