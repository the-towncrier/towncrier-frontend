import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownIcon, SparklesIcon, ShieldCheckIcon, QuoteIcon } from 'lucide-react';
import { ScriptHero as Hero } from '../../../types/script';

const EASE = [0.23, 1, 0.32, 1] as const;

export function ScriptHero({ hero }: { hero: Hero }) {
  switch (hero.variant) {
    case 'editorial-portrait':
      return <EditorialPortraitHero hero={hero} />;
    case 'broadside':
      return <BroadsideHero hero={hero} />;
    case 'cinematic-monument':
      return <CinematicMonumentHero hero={hero} />;
    case 'cultural-collage':
      return <CulturalCollageHero hero={hero} />;
    case 'scoreboard':
      return <ScoreboardHero hero={hero} />;
    case 'woodcut':
      return <WoodcutHero hero={hero} />;
    case 'caravan':
      return <CaravanHero hero={hero} />;
    case 'pyramid':
      return <PyramidHero hero={hero} />;
    case 'split-road':
      return <RoadHero hero={hero} />;
    default:
      return <EditorialPortraitHero hero={hero} />;
  }
}

function Scroll() {
  return (
    <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest opacity-70">
      <ArrowDownIcon className="h-3.5 w-3.5" /> Scroll to enter
    </span>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   1. EDITORIAL PORTRAIT HERO:
   Designed for Biographies, Pioneers, Leaders & Thinkers (e.g. Funmilayo Ransome-Kuti)
   Elegant split: Authentic portrait framed with archival deckle, refined serif
   typography, personal badge, zero sports scoreboards.
───────────────────────────────────────────────────────────────────────────── */
function EditorialPortraitHero({ hero }: { hero: Hero }) {
  const titlePartOne = hero.title[0] || '';
  const titlePartTwo = hero.title.slice(1).join(' ');

  return (
    <section id="hero" className="grain relative flex min-h-screen w-full items-center overflow-hidden bg-s-bg pt-24 text-s-fg">
      <div className="mx-auto grid w-full max-w-[1440px] items-center gap-12 px-6 pb-20 md:px-16 lg:grid-cols-12 lg:gap-16">
        {/* Left Editorial Copy */}
        <div className="lg:col-span-7">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-s-accent/15 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-widest text-s-accent border border-s-accent/30">
              <ShieldCheckIcon className="h-3 w-3" /> Historical Record
            </span>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-s-muted">{hero.eyebrow}</p>
          </div>

          <h1 className="mt-8 font-serif text-5xl leading-[0.94] tracking-tight sm:text-7xl md:text-8xl lg:text-[6.8rem]">
            <motion.span
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: EASE }}
              className="block font-medium"
            >
              {titlePartOne}
            </motion.span>
            {titlePartTwo && (
              <motion.span
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.08, ease: EASE }}
                className="block font-normal italic text-s-accent"
              >
                {titlePartTwo}
              </motion.span>
            )}
          </h1>

          <p className="mt-8 max-w-xl text-lg leading-relaxed text-s-fg/80 md:text-xl">
            {hero.sub}
          </p>

          {hero.quote && (
            <div className="mt-8 border-l-2 border-s-accent/50 pl-4 py-1 max-w-lg">
              <p className="font-serif italic text-base text-s-fg/90">"{hero.quote}"</p>
              {hero.quoteAuthor && (
                <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-s-muted">— {hero.quoteAuthor}</p>
              )}
            </div>
          )}

          <div className="mt-10">
            <Scroll />
          </div>
        </div>

        {/* Right Authentic Archival Portrait Frame */}
        <div className="flex justify-center lg:col-span-5">
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="group relative w-full max-w-[420px]"
          >
            <div className="relative overflow-hidden rounded-[24px] border border-white/10 bg-surface/70 p-3 shadow-2xl backdrop-blur">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[18px]">
                <img
                  src={hero.image}
                  alt={hero.imageAlt}
                  className="archival h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-widest text-white/60">Archival Portrait</span>
                    <p className="font-medium text-xs text-white">{hero.badge || 'Verified Archive'}</p>
                  </div>
                  {hero.statBadge && (
                    <div className="rounded-xl bg-white/20 px-3 py-1.5 backdrop-blur text-right">
                      <p className="font-display text-lg text-white leading-none">{hero.statBadge.value}</p>
                      <p className="font-mono text-[9px] uppercase tracking-wider text-white/70">{hero.statBadge.label}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   2. BROADSIDE HERO:
   Designed for Revolutions, Strikes, Uprisings & Turning Points (e.g. Aba Women's War)
   Vintage newsprint styling, telegram timestamps, urgent banner, bold headlines.
───────────────────────────────────────────────────────────────────────────── */
function BroadsideHero({ hero }: { hero: Hero }) {
  return (
    <section id="hero" className="grain relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-s-bg pt-24 text-s-fg">
      <div className="mx-auto w-full max-w-[1400px] px-6 md:px-16">
        {/* Newspaper Masthead Line */}
        <div className="flex flex-wrap items-center justify-between border-b border-s-fg/20 pb-4 pt-2 font-mono text-[11px] uppercase tracking-[0.25em] text-s-muted">
          <span>TOWNCRIER SPECIAL DISPATCH</span>
          <span>{hero.eyebrow}</span>
          <span>HISTORICAL ARCHIVE</span>
        </div>

        {/* Giant Headline */}
        <div className="mt-8">
          <h1 className="font-display uppercase leading-[0.85] tracking-tight text-[14vw] md:text-[9vw] lg:text-[7.5rem]">
            {hero.title.map((t, i) => (
              <motion.span
                key={t}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: i * 0.08, ease: EASE }}
                className={`block ${i % 2 === 1 ? 'italic text-s-accent font-serif normal-case' : ''}`}
              >
                {t}
              </motion.span>
            ))}
          </h1>
        </div>
      </div>

      {/* Panoramic Archival Imagery & Narrative Box */}
      <div className="relative mt-8 w-full">
        <div className="relative mx-auto w-full max-w-[1400px] px-6 md:px-16">
          <div className="relative aspect-[16/7] w-full overflow-hidden rounded-[24px] border border-white/10 shadow-2xl">
            <img src={hero.image} alt={hero.imageAlt} className="archival h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-s-bg via-transparent to-black/30" />
            <div className="absolute bottom-6 left-6 right-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <p className="max-w-2xl text-lg leading-relaxed text-white drop-shadow-md md:text-xl">
                {hero.sub}
              </p>
              <Scroll />
            </div>
          </div>
        </div>
      </div>

      <div className="py-6" />
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   3. CINEMATIC MONUMENT HERO:
   Designed for Ancient Empires, Dynasties & Wonders (e.g. Benin Bronzes, Mali Empire)
   Atmospheric gold/bronze accents, monumental serif typography, cartographic coords.
───────────────────────────────────────────────────────────────────────────── */
function CinematicMonumentHero({ hero }: { hero: Hero }) {
  return (
    <section id="hero" className="grain relative flex min-h-screen w-full flex-col justify-end overflow-hidden bg-s-bg text-white">
      <img src={hero.image} alt={hero.imageAlt} className="archival kenburns absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-s-bg via-s-bg/60 to-black/40" />

      <div className="relative mx-auto w-full max-w-[1400px] px-6 pb-16 pt-32 md:px-16 md:pb-24">
        <div className="inline-flex items-center gap-2 rounded-full bg-s-accent/20 px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.25em] text-s-accent backdrop-blur border border-s-accent/30">
          <SparklesIcon className="h-3.5 w-3.5" /> Ancient Sovereign Empire
        </div>

        <p className="mt-4 font-mono text-xs uppercase tracking-[0.3em] text-white/70">{hero.eyebrow}</p>

        <h1 className="mt-6 font-serif text-6xl leading-[0.92] md:text-8xl lg:text-[7.5rem]">
          {hero.title.map((t, i) => (
            <motion.span
              key={t}
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: i * 0.1, ease: EASE }}
              className={`block ${i === hero.title.length - 1 ? 'italic text-s-accent' : ''}`}
            >
              {t}
            </motion.span>
          ))}
        </h1>

        <div className="mt-10 flex flex-col justify-between gap-6 border-t border-white/20 pt-8 md:flex-row md:items-end">
          <p className="max-w-xl text-lg leading-relaxed text-white/90 md:text-xl">{hero.sub}</p>
          <Scroll />
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   4. CULTURAL COLLAGE HERO:
   Designed for Music, Festivals, Arts & Cinema (e.g. FESTAC 77, Highlife, Nollywood)
   Vinyl sleeve vibe, energetic display typography, layered cultural badge.
───────────────────────────────────────────────────────────────────────────── */
function CulturalCollageHero({ hero }: { hero: Hero }) {
  return (
    <section id="hero" className="grain relative flex min-h-screen w-full items-center overflow-hidden bg-s-bg pt-24 text-s-fg">
      <div className="mx-auto grid w-full max-w-[1400px] items-center gap-12 px-6 pb-20 md:px-16 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-s-accent">{hero.eyebrow}</p>

          <h1 className="mt-6 font-display uppercase leading-[0.88] tracking-tight text-5xl sm:text-7xl md:text-8xl lg:text-[6.5rem]">
            {hero.title[0]}
            <br />
            <span className="font-serif font-normal normal-case italic text-s-accent">
              {hero.title.slice(1).join(' ') || hero.title[0]}
            </span>
          </h1>

          <p className="mt-8 max-w-xl text-lg leading-relaxed text-s-muted md:text-xl">{hero.sub}</p>

          <div className="mt-10">
            <Scroll />
          </div>
        </div>

        <div className="flex justify-center lg:col-span-5">
          <motion.div
            animate={{ rotate: [-1, 1, -1] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
            className="relative w-full max-w-[440px] rounded-[28px] bg-surface p-4 shadow-2xl border border-white/10"
          >
            <div className="aspect-[4/3] overflow-hidden rounded-[20px]">
              <img src={hero.image} alt={hero.imageAlt} className="h-full w-full object-cover" />
            </div>
            <div className="mt-4 flex items-center justify-between px-2 font-mono text-[11px] uppercase tracking-wider text-s-muted">
              <span>Cultural Archive</span>
              <span className="text-s-accent">{hero.badge || 'Preserved Sound & Film'}</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   5. SCOREBOARD HERO:
   Strictly for actual sports, matches, athletic contests and explicit showdowns
───────────────────────────────────────────────────────────────────────────── */
function ScoreboardHero({ hero }: { hero: Hero }) {
  const hasScores = !!hero.scores;

  return (
    <section id="hero" className="grain relative flex min-h-screen w-full flex-col justify-end overflow-hidden bg-s-bg text-white">
      <img src={hero.image} alt={hero.imageAlt} className="archival kenburns absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-black/55" />
      <div className="relative mx-auto w-full max-w-[1400px] px-6 pb-16 pt-28 md:px-16 md:pb-24">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-white/70">{hero.eyebrow}</p>
        <div className="mt-8 grid grid-cols-[1fr_auto_1fr] items-end gap-4 md:gap-10">
          {hero.title.map((t, i) => (
            <motion.span
              key={t}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: i * 0.08, ease: EASE }}
              className={`font-display uppercase leading-[0.8] ${
                i === 1 ? 'pb-3 font-serif text-4xl normal-case italic text-s-accent md:text-7xl' : 'text-[18vw] md:text-[12vw] lg:text-[11rem]'
              } ${i === 2 ? 'text-right' : ''}`}
            >
              {t}
            </motion.span>
          ))}
        </div>

        {hasScores ? (
          <div className="mt-6 grid grid-cols-2 gap-3 font-display text-5xl md:text-7xl">
            <div className="rounded-[20px] bg-white/10 px-6 py-4 backdrop-blur">
              <span className="block font-mono text-xs uppercase tracking-wider text-white/60">{hero.scores?.teamA}</span>
              {hero.scores?.scoreA}
            </div>
            <div className="rounded-[20px] bg-s-accent px-6 py-4 text-right text-s-on-accent">
              <span className="block font-mono text-xs uppercase tracking-wider text-black/60">{hero.scores?.teamB}</span>
              {hero.scores?.scoreB}
            </div>
          </div>
        ) : (
          <div className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2 font-mono text-xs uppercase tracking-widest text-white backdrop-blur">
            Historic Clash · Showdown
          </div>
        )}

        <div className="mt-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <p className="max-w-xl text-lg leading-relaxed text-white/85">{hero.sub}</p>
          <Scroll />
        </div>
      </div>
    </section>
  );
}

/* Woodcut Hero: paper, huge serif, woodcut framed like a print */
function WoodcutHero({ hero }: { hero: Hero }) {
  return (
    <section id="hero" className="relative flex min-h-screen w-full items-center overflow-hidden bg-s-bg pt-24 text-s-fg">
      <div className="mx-auto grid w-full max-w-[1400px] items-center gap-14 px-6 pb-20 md:px-16 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-s-muted">{hero.eyebrow}</p>
          <h1 className="mt-8 font-serif text-6xl leading-[0.95] md:text-8xl lg:text-[7.5rem]">
            {hero.title.map((t, i) => (
              <motion.span
                key={t}
                initial={{ opacity: 0, rotate: i % 2 ? 2 : -2, y: 20 }}
                animate={{ opacity: 1, rotate: 0, y: 0 }}
                transition={{ duration: 0.3, delay: i * 0.1, ease: EASE }}
                className={`block ${i === hero.title.length - 1 ? 'italic text-s-accent' : ''}`}
              >
                {t}
              </motion.span>
            ))}
          </h1>
          <p className="mt-10 max-w-lg text-lg leading-relaxed text-s-muted">{hero.sub}</p>
          <div className="mt-10">
            <Scroll />
          </div>
        </div>
        <motion.figure
          animate={{ rotate: [-1.5, 1.5, -1.5] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
          className="rounded-[28px] bg-white p-4 shadow-[0_30px_60px_rgba(15,19,28,0.12)] lg:col-span-5"
        >
          <img src={hero.image} alt={hero.imageAlt} className="aspect-[4/5] w-full rounded-[18px] object-cover" />
          <figcaption className="mt-3 px-1 font-mono text-[11px] uppercase tracking-wider text-s-muted">Woodcut-style illustration</figcaption>
        </motion.figure>
      </div>
    </section>
  );
}

/* Caravan Hero: wide caravan panorama */
function CaravanHero({ hero }: { hero: Hero }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const x = useTransform(scrollYProgress, [0, 1], ['0%', '-12%']);
  return (
    <section id="hero" ref={ref} className="relative flex min-h-screen w-full flex-col overflow-hidden bg-s-bg pt-24 text-s-fg">
      <div className="mx-auto w-full max-w-[1400px] px-6 md:px-16">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-s-muted">{hero.eyebrow}</p>
        <h1 className="mt-6 font-display text-6xl leading-[0.9] tracking-tight md:text-9xl">
          {hero.title[0]}
          <br />
          <span className="font-serif font-normal italic text-s-accent">{hero.title[1] || hero.title[0]}</span>
        </h1>
      </div>
      <div className="relative mt-10 flex-1 overflow-hidden">
        <motion.img style={{ x }} src={hero.image} alt={hero.imageAlt} className="absolute inset-y-0 left-0 h-full w-[125%] max-w-none object-cover" />
        <div className="absolute inset-x-0 bottom-0 flex flex-col justify-between gap-6 bg-s-bg/80 px-6 py-8 backdrop-blur md:flex-row md:items-end md:px-16">
          <p className="max-w-2xl text-lg leading-relaxed">{hero.sub}</p>
          <Scroll />
        </div>
      </div>
    </section>
  );
}

/* Pyramid Hero: stacked title */
function PyramidHero({ hero }: { hero: Hero }) {
  return (
    <section id="hero" className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-s-bg px-6 pb-16 pt-28 text-center text-s-fg">
      <p className="font-mono text-xs uppercase tracking-[0.3em] text-s-muted">{hero.eyebrow}</p>
      <h1 className="mt-8 font-display uppercase leading-[0.85]">
        {[...hero.title].reverse().map((t, i, arr) => (
          <motion.span
            key={t}
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, delay: (arr.length - 1 - i) * 0.12, ease: EASE }}
            className="block"
            style={{ fontSize: `clamp(2.5rem, ${6 + i * 4}vw, ${4 + i * 3.2}rem)` }}
          >
            {arr[arr.length - 1 - i]}
          </motion.span>
        ))}
      </h1>
      <div className="mt-10 w-full max-w-3xl overflow-hidden rounded-[28px]">
        <img src={hero.image} alt={hero.imageAlt} className="aspect-[16/8] w-full object-cover" />
      </div>
      <p className="mt-8 max-w-xl text-lg leading-relaxed text-s-muted">{hero.sub}</p>
      <div className="mt-8">
        <Scroll />
      </div>
    </section>
  );
}

/* Road Hero: split screen for overnight shifts */
function RoadHero({ hero }: { hero: Hero }) {
  return (
    <section id="hero" className="relative flex min-h-screen w-full flex-col overflow-hidden bg-s-bg pt-24 text-s-fg">
      <div className="relative grid flex-1 md:grid-cols-2">
        <div className="relative flex items-center justify-center overflow-hidden">
          <img src={hero.image} alt="" aria-hidden className="archival absolute inset-0 h-full w-full object-cover opacity-30" />
          <motion.span
            initial={{ opacity: 1 }}
            animate={{ opacity: 0.25 }}
            transition={{ duration: 0.3, delay: 0.9 }}
            className="relative font-display text-[28vw] uppercase leading-none line-through decoration-8 md:text-[14vw]"
          >
            {hero.title[0]}
          </motion.span>
        </div>
        <div className="relative flex items-center justify-center overflow-hidden bg-s-accent text-s-on-accent">
          <motion.span
            initial={{ x: -80, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.3, delay: 1.1, ease: EASE }}
            className="font-display text-[28vw] uppercase leading-none md:text-[14vw]"
          >
            {hero.title[1] || hero.title[0]}
          </motion.span>
        </div>
        <div aria-hidden className="pointer-events-none absolute inset-y-0 left-1/2 hidden -translate-x-1/2 border-l-[10px] border-dashed border-white md:block" />
      </div>
      <div className="mx-auto flex w-full max-w-[1400px] flex-col justify-between gap-6 px-6 py-10 md:flex-row md:items-end md:px-16">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-s-muted">{hero.eyebrow}</p>
          <p className="mt-4 max-w-xl text-lg leading-relaxed">{hero.sub}</p>
        </div>
        <Scroll />
      </div>
    </section>
  );
}