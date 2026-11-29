import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PlusIcon, XIcon } from 'lucide-react';
import { FactCard } from '../../../types/story';
import { FlowReveal } from '../kit/FlowReveal';
import { useSound } from '../../../contexts/SoundContext';

export function SceneFacts({ title = 'Wait, what?', items }: {title?: string;items: FactCard[];}) {
  const [open, setOpen] = useState<number | null>(null);
  const { cue } = useSound();

  return (
    <section className="px-4 py-12 sm:px-6 sm:py-20 md:px-16 md:py-36">
      <div className="mx-auto max-w-[1400px]">
        <FlowReveal>
          <h2 className="font-display text-4xl sm:text-6xl leading-none md:text-8xl">{title}</h2>
          <p className="mt-2.5 text-xs sm:text-sm opacity-60">Tap a card.</p>
        </FlowReveal>
        <ul className="mt-8 sm:mt-12 grid gap-4 sm:gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((f, i) => {
            const isOpen = open === i;
            return (
              <motion.li
                key={f.hook}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.3, delay: (i % 3) * 0.05, ease: [0.23, 1, 0.32, 1] }}
              >
                <button
                  type="button"
                  onClick={() => {
                    setOpen(isOpen ? null : i);
                    if (!isOpen) cue('pop');
                  }}
                  aria-expanded={isOpen}
                  className={`group relative flex h-full min-h-[250px] sm:min-h-[300px] w-full flex-col overflow-hidden rounded-[20px] sm:rounded-[24px] p-5 sm:p-7 text-left transition-all duration-300 shadow-md ${
                    isOpen
                      ? 'bg-s-accent text-s-on-accent'
                      : f.image
                        ? 'text-white bg-s-surface hover:brightness-105 border border-white/10'
                        : 'bg-s-surface hover:brightness-105 border border-white/10'
                  }`}
                >
                  {/* Rich background image matching the card's historical copy */}
                  {f.image && (
                    <div className="absolute inset-0 z-0 overflow-hidden">
                      <img
                        src={f.image}
                        alt={f.imageAlt || f.hook}
                        className={`h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 ${
                          isOpen
                            ? 'opacity-25 scale-105 filter blur-[1px]'
                            : 'opacity-55 group-hover:opacity-65'
                        }`}
                      />
                      {/* Gradient overlay for contrast and legibility */}
                      <div
                        className={`absolute inset-0 transition-opacity duration-300 ${
                          isOpen
                            ? 'bg-gradient-to-t from-s-accent via-s-accent/90 to-s-accent/70'
                            : 'bg-gradient-to-t from-black/95 via-black/60 to-black/30'
                        }`}
                      />
                    </div>
                  )}

                  <div className="relative z-10 flex h-full w-full flex-col">
                    <span className="flex w-full items-start justify-between gap-4">
                      <span className={`font-mono text-[11px] uppercase tracking-widest backdrop-blur-md rounded-full px-2.5 py-0.5 border ${
                        f.image && !isOpen
                          ? 'text-white/90 bg-white/20 border-white/20'
                          : 'opacity-80 bg-white/10 border-white/10'
                      }`}>
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className={`rounded-full p-1.5 backdrop-blur-md transition-transform duration-200 group-hover:scale-110 border ${
                        f.image && !isOpen
                          ? 'text-white bg-white/20 border-white/20'
                          : 'bg-white/15 border-white/10'
                      }`}>
                        {isOpen ? <XIcon className="h-4 w-4" /> : <PlusIcon className="h-4 w-4" />}
                      </span>
                    </span>

                    <AnimatePresence mode="wait" initial={false}>
                      <motion.span
                        key={isOpen ? 'r' : 'h'}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
                        className={`mt-auto pt-8 ${
                          isOpen
                            ? 'text-base leading-relaxed drop-shadow-sm font-sans'
                            : `font-display text-2xl md:text-3xl leading-[1.08] drop-shadow-md ${f.image ? 'text-white' : ''}`
                        }`}
                      >
                        {isOpen ? f.reveal : f.hook}
                      </motion.span>
                    </AnimatePresence>
                  </div>
                </button>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}