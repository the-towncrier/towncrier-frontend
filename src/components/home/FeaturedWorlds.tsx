import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRightIcon, HeadphonesIcon } from 'lucide-react';
import { Story } from '../../types/story';

export function FeaturedWorlds({ stories }: {stories: Story[];}) {
  const [active, setActive] = useState(0);
  const s = stories[active];

  return (
    <section id="worlds" className="scroll-mt-20 px-4 pb-12 pt-10 sm:px-6 sm:pb-20 sm:pt-16 md:px-16 md:pb-36 md:pt-36">
      <div className="flex items-end justify-between gap-6">
        <h2 className="font-tight text-3xl sm:text-5xl md:text-7xl font-bold leading-[0.95] tracking-[-0.04em]">
          Now showing.
          <br />
          <span className="font-serif font-normal italic text-stone">{stories.length} worlds. Pick one.</span>
        </h2>
        <p className="hidden items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-stone md:flex">
          <HeadphonesIcon className="h-3.5 w-3.5" /> Every story has its own sound
        </p>
      </div>

      <div className="mt-10 sm:mt-14 md:mt-20 grid gap-8 lg:grid-cols-12 lg:gap-16">
        <div className="relative lg:col-span-5">
        <ol className="subtle-scroll max-h-[420px] overflow-y-auto pr-3 lg:absolute lg:inset-0 lg:max-h-none">
          {stories.map((st, i) => {
              const on = i === active;
              return (
                <li key={st.slug} className="border-t border-hair last:border-b">
                <Link
                    to={`/story/${st.slug}`}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    title={st.title}
                    className="group flex items-center gap-4 py-3">
                    
                  <span className="w-7 shrink-0 font-mono text-xs text-stone">{String(i + 1).padStart(2, '0')}</span>
                  {/* Thumbnail */}
                  <span className={`relative h-12 w-12 shrink-0 overflow-hidden rounded-[10px] transition-opacity duration-200 ${on ? 'opacity-100' : 'opacity-40 group-hover:opacity-70'}`}>
                    <img src={st.image} alt={`${st.title} archival thumbnail`} loading="lazy" decoding="async" className="h-full w-full object-cover" />
                  </span>
                  <span className={`min-w-0 flex-1 font-tight text-lg font-semibold leading-tight tracking-tight transition-colors duration-200 md:text-xl ${on ? 'text-ink' : 'text-stone/70'}`}>
                    {st.title}
                  </span>
                  <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-[background-color,color,transform] duration-200 ${on ? 'rotate-0 bg-ink text-canvas' : '-rotate-45 bg-hair/60 text-stone'}`}>
                      
                    <ArrowUpRightIcon className="h-4 w-4" />
                  </span>
                </Link>
              </li>);

            })}
        </ol>
        </div>

        <div className="lg:col-span-7">
          <Link to={`/story/${s.slug}`} className="group relative block aspect-[4/5] overflow-hidden rounded-[28px] bg-ink sm:aspect-[16/11]">
            <AnimatePresence initial={false}>
              <motion.img
                key={s.slug}
                src={s.image}
                alt={s.imageAlt || s.title || 'Towncrier historical story'}
                initial={{ opacity: 0, scale: 1.06 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
                className="absolute inset-0 h-full w-full object-cover" />
              
            </AnimatePresence>
            <div className="absolute inset-0 bg-black/30" />
            <div className="absolute inset-x-3 bottom-3 flex items-end justify-between gap-4 rounded-[20px] p-5 md:p-6" style={{ backgroundColor: s.theme.bg, color: s.theme.fg }}>
              <div className="min-w-0">
                <p className="font-mono text-[11px] uppercase tracking-widest opacity-70">{s.period} · {s.readMinutes} min</p>
                <p className="mt-2 line-clamp-2 max-w-lg text-base font-medium leading-snug md:text-lg">{s.hook}</p>
              </div>
              <span className="shrink-0 whitespace-nowrap rounded-full px-4 py-2.5 text-sm font-semibold" style={{ backgroundColor: s.theme.accent, color: s.theme.onAccent }}>
                Enter
              </span>
            </div>
          </Link>
        </div>
      </div>
    </section>);

}