import { motion } from 'framer-motion';
import { Marquee } from '../kit/Marquee';
import { LAGOS_IMG, neighbourhoods } from '../../../data/lagos';

const TILES = [
  { src: LAGOS_IMG.market, alt: 'Crowded textile market with colourful umbrellas', cls: 'left-[2%] top-[18%] w-40 md:w-56 -rotate-6' },
  { src: LAGOS_IMG.street60s, alt: 'A busy 1960s Lagos street in black and white', cls: 'right-[3%] top-[14%] w-44 md:w-64 rotate-3 archival' },
  { src: LAGOS_IMG.night, alt: 'A packed afrobeat club dance floor', cls: 'right-[8%] bottom-[18%] w-40 md:w-52 -rotate-3' },
  { src: LAGOS_IMG.bridge, alt: 'A long bridge across the lagoon', cls: 'left-[6%] bottom-[16%] w-44 md:w-60 rotate-6' },
];

const STICKERS = [
  { text: 'Eko o ni baje!', cls: 'left-[28%] top-[20%] -rotate-12 bg-[#0f131c] text-[#e8e9ec]' },
  { text: 'No parking', cls: 'right-[26%] top-[28%] rotate-6 bg-[#1f3c88] text-white' },
  { text: 'Oshodi! Oshodi!', cls: 'left-[10%] bottom-[8%] -rotate-6 bg-white text-[#0f131c]' },
];

export function LagosHero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] w-full flex-col overflow-hidden bg-[#e8e9ec] pt-16 text-[#0f131c]"
    >
      <div className="relative flex flex-1 items-center justify-center">
        {/* Floating tiles — desktop only; they overlap the title on mobile */}
        {TILES.map((t, i) => (
          <motion.div
            key={t.src}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.25, delay: 0.1 + i * 0.05, ease: [0.23, 1, 0.32, 1] }}
            className={`absolute hidden rounded-[14px] bg-white p-1.5 shadow-lg md:block ${t.cls}`}
          >
            <img
              src={t.src}
              alt={t.alt}
              className={`aspect-[4/3] w-full rounded-[10px] object-cover ${t.cls.includes('archival') ? 'archival' : ''}`}
            />
          </motion.div>
        ))}

        {/* Stickers — large screens only */}
        {STICKERS.map((s, i) => (
          <motion.span
            key={s.text}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.2, delay: 0.35 + i * 0.06, ease: [0.23, 1, 0.32, 1] }}
            className={`absolute z-20 hidden rounded-full px-4 py-1.5 font-marker text-lg lg:block ${s.cls}`}
          >
            {s.text}
          </motion.span>
        ))}

        {/* Centre content — fully responsive */}
        <div className="relative z-10 w-full px-5 py-10 text-center">
          <p className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.3em] opacity-60">
            Stop 00 · The Story of
          </p>
          <h1
            className="img-text font-display uppercase leading-[0.85] text-[22vw] sm:text-[18vw] md:text-[16vw] lg:text-[14rem]"
            style={{ backgroundImage: `url(${LAGOS_IMG.danfo})`, WebkitTextStroke: '2px #0f131c' }}
          >
            Lagos
          </h1>
          <p className="mx-auto mt-4 sm:mt-6 max-w-xs sm:max-w-xl text-base sm:text-lg font-medium leading-relaxed">
            A lagoon island that became a megacity. Named by the Portuguese, fought over by kings
            and empires, built by returnees, powered by hustle, and permanently in traffic.
          </p>
        </div>
      </div>

      {/* Neighbourhood marquee */}
      <div className="bg-[#0f131c] py-3 font-display text-xl sm:text-2xl uppercase text-[#e8e9ec] md:text-3xl">
        <Marquee
          items={neighbourhoods
            .map((n) => n.name)
            .concat(['Obalende', 'CMS', 'Idumota', 'Ajegunle', 'Ikorodu', 'Ojota'])}
          duration={40}
          separator="→"
        />
      </div>
    </section>
  );
}