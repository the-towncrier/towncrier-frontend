import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Face } from '../../../types/story';

export function ScenePeople({ title, people, note, kicker }: {title: string;people: Face[];note?: string;kicker?: string;}) {
  const [active, setActive] = useState(0);

  return (
    <section className="px-3 py-12 sm:py-20 md:px-6 md:py-32">
      <div className="mb-6 sm:mb-10 px-2 sm:px-3 md:px-10">
        {kicker && (
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.3em] opacity-60">
            {kicker}
          </p>
        )}
        <h2 className="font-display text-3xl sm:text-5xl leading-none md:text-7xl">{title}</h2>
      </div>
      <div className="flex h-[75vh] sm:h-[78vh] flex-col gap-2 md:flex-row md:gap-3">
        {people.map((p, i) => {
          const on = i === active;
          return (
            <button
              key={p.name}
              type="button"
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
              aria-pressed={on}
              className="relative min-h-0 min-w-0 overflow-hidden rounded-[20px] text-left text-white transition-[flex-grow] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)]"
              style={{ flexGrow: on ? 4 : 1, flexBasis: 0 }}>
              
              <img src={p.image} alt={`Illustrated portrait of ${p.name}`} loading="lazy" decoding="async" className={`absolute inset-0 h-full w-full object-cover object-top transition-[filter] duration-300 ${on ? '' : 'grayscale'}`} />
              <div className={`absolute inset-0 transition-colors duration-300 ${on ? 'bg-black/25' : 'bg-black/55'}`} />
              <div className="absolute inset-x-0 bottom-0 p-5 md:p-7">
                <p className={`font-display leading-none ${on ? 'text-4xl md:text-6xl' : 'truncate text-lg md:text-xl'}`}>{p.name}</p>
                <AnimatePresence>
                  {on &&
                  <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2, delay: 0.1 }}>
                      <p className="mt-2 font-mono text-[11px] uppercase tracking-widest text-white/75">{p.role}</p>
                      <p className="mt-3 max-w-md text-base leading-snug md:text-lg">{p.line}</p>
                    </motion.div>
                  }
                </AnimatePresence>
              </div>
            </button>);

        })}
      </div>
      {note && <p className="mt-4 px-3 text-xs opacity-55 md:px-10">{note}</p>}
    </section>);

}