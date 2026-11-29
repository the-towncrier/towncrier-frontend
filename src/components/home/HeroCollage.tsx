import { useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, MotionValue, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { ArrowDownIcon, ShuffleIcon } from 'lucide-react';
import { Story } from '../../types/story';
import { Marquee } from '../story/kit/Marquee';
import { TalkingGangan } from '../mascot/TalkingGangan';
import { ganganSiteLines } from '../../data/ganganLines';

interface Slot {
  className: string;
  rotate: number;
  depth: number;
  w: string;
}

const SLOTS: Slot[] = [
{ className: 'left-[3%] top-[14%]', rotate: -8, depth: 30, w: 'w-44 xl:w-56' },
{ className: 'right-[4%] top-[12%]', rotate: 6, depth: 45, w: 'w-40 xl:w-52' },
{ className: 'left-[10%] bottom-[16%]', rotate: 5, depth: 55, w: 'w-40 xl:w-48' },
{ className: 'right-[12%] bottom-[14%]', rotate: -5, depth: 25, w: 'w-48 xl:w-60' }];


function FloatingCard({ story, slot, mx, my }: {story: Story;slot: Slot;mx: MotionValue<number>;my: MotionValue<number>;}) {
  const x = useTransform(mx, (v) => v * slot.depth);
  const y = useTransform(my, (v) => v * slot.depth);
  return (
    <motion.div style={{ x, y, rotate: slot.rotate }} className={`absolute z-0 hidden lg:block ${slot.className} ${slot.w}`}>
      <Link to={`/story/${story.slug}`} className="group block p-2 shadow-[0_30px_60px_rgba(0,0,0,0.6)]" style={{ backgroundColor: story.theme.bg }}>
        <div className="overflow-hidden">
          <img src={story.image} alt={story.imageAlt || story.title || 'Towncrier archival story'} decoding="async" className="aspect-[4/5] w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.06]" />
        </div>
        <p className="px-1 pb-1 pt-2 font-display text-sm uppercase leading-tight" style={{ color: story.theme.fg }}>
          {story.title}
        </p>
      </Link>
    </motion.div>);

}

export function HeroCollage({ featured }: {featured: Story[];}) {
  const ref = useRef<HTMLElement>(null);
  const navigate = useNavigate();
  const reduce = useReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const mx = useSpring(rawX, { stiffness: 80, damping: 20 });
  const my = useSpring(rawY, { stiffness: 80, damping: 20 });

  const onMove = (e: React.MouseEvent) => {
    if (reduce || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    rawX.set((e.clientX - r.left) / r.width - 0.5);
    rawY.set((e.clientY - r.top) / r.height - 0.5);
  };

  const surprise = () => {
    const s = featured[Math.floor(Math.random() * featured.length)];
    navigate(`/story/${s.slug}`);
  };

  return (
    <section ref={ref} onMouseMove={onMove} aria-labelledby="hero-title" className="grain relative flex min-h-screen w-full flex-col overflow-hidden bg-ink pt-20 sm:pt-24">
      {featured.slice(0, SLOTS.length).map((s, i) =>
      <FloatingCard key={s.slug} story={s} slot={SLOTS[i]} mx={mx} my={my} />
      )}

      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col items-center justify-center px-4 py-8 sm:px-5 sm:py-16 text-center">
        <p className="mb-4 sm:mb-6 font-mono text-[11px] sm:text-xs uppercase tracking-[0.25em] sm:tracking-[0.3em] text-muted">Towncrier · real stories, experienced</p>
        <h1 id="hero-title" className="relative font-display text-[17vw] uppercase leading-[0.82] text-bone sm:text-[15vw] lg:text-[11.5rem]">
          Real life
          <br />
          has better
          <br />
          plots.
          <motion.span
            initial={{ opacity: 0, scale: 0.96, rotate: -8 }}
            animate={{ opacity: 1, scale: 1, rotate: -6 }}
            transition={{ duration: 0.3, delay: 0.25, ease: [0.23, 1, 0.32, 1] }}
            className="pointer-events-none absolute left-1/2 top-[40%] -translate-x-1/2 whitespace-nowrap font-marker text-[7.5vw] normal-case text-criersoft sm:text-[7vw] lg:text-8xl">
            
            no, seriously
          </motion.span>
        </h1>
        <p className="mt-6 sm:mt-10 max-w-xl text-base sm:text-lg leading-relaxed text-bone/80">
          We turn real events, people and places into stories you scroll through like a documentary. The photos, the maps, the drama, the weird bits nobody taught you in school. Starting in Nigeria, heading everywhere.
        </p>
        <div className="mt-6 sm:mt-10 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
          <a href="#worlds" className="inline-flex items-center gap-2.5 sm:gap-3 whitespace-nowrap rounded-full bg-ember py-2 pl-5 pr-2 sm:pl-6 text-sm font-semibold text-white transition-transform duration-150 active:scale-[0.98]">
            Explore stories
            <span className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full bg-ink text-bone">
              <ArrowDownIcon className="h-4 w-4" />
            </span>
          </a>
          <button
            type="button"
            onClick={surprise}
            className="inline-flex items-center gap-2.5 whitespace-nowrap rounded-full border border-bone/40 px-5 sm:px-6 py-3 sm:py-[15px] text-sm font-semibold text-bone transition-colors hover:border-bone hover:bg-bone hover:text-ink">
            
            <ShuffleIcon className="h-4 w-4" /> Surprise me
          </button>
        </div>
      </div>

      <div className="absolute bottom-20 left-5 z-20 hidden md:block">
        <TalkingGangan lines={ganganSiteLines.home} size={90} mood="curious" bubble="right" open={false} bubbleClassName="w-56" />
      </div>

      <div className="relative z-10 -rotate-1 bg-ember py-3 font-display text-2xl uppercase text-white md:text-3xl">
        <Marquee items={featured.map((s) => s.title)} duration={45} separator="●" />
      </div>
    </section>);

}