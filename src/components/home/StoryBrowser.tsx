import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRightIcon } from 'lucide-react';
import { Story } from '../../types/story';

const FILTERS = ['All', 'Nigeria', 'People', 'History', 'Culture', 'Places', 'Events', 'Weird'] as const;
type Filter = (typeof FILTERS)[number];

const SPANS = ['md:col-span-7 md:row-span-2', 'md:col-span-5', 'md:col-span-5', 'md:col-span-4', 'md:col-span-4', 'md:col-span-4'];

export function StoryBrowser({ stories }: {stories: Story[];}) {
  const [filter, setFilter] = useState<Filter>('All');
  const list = useMemo(
    () =>
    stories.filter((s) => {
      if (s.status !== 'published') return false;
      if (filter === 'All') return true;
      if (filter === 'Nigeria') return s.region === 'Nigeria';
      return s.categories.includes(filter);
    }),
    [stories, filter]
  );

  return (
    <section className="px-4 py-12 sm:px-6 sm:py-20 md:px-16 md:py-36">
      <div className="flex flex-col justify-between gap-6 sm:gap-8 lg:flex-row lg:items-end">
        <h2 className="font-tight text-3xl sm:text-5xl md:text-7xl font-bold leading-[0.95] tracking-[-0.04em]">
          The archive.
          <br />
          <span className="font-serif font-normal italic text-stone">Every story, ready to enter.</span>
        </h2>
        <div role="tablist" aria-label="Filter stories" className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 sm:-mx-6 sm:px-6 lg:mx-0 lg:px-0">
          {FILTERS.map((f) =>
          <button
            key={f}
            role="tab"
            type="button"
            aria-selected={filter === f}
            onClick={() => setFilter(f)}
            className={`whitespace-nowrap rounded-full px-3.5 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm font-medium transition-colors ${filter === f ? 'bg-ink text-canvas' : 'bg-hair/60 text-ink hover:bg-hair'}`}>
            
              {f}
            </button>
          )}
        </div>
      </div>

      <motion.ul layout className="mt-10 sm:mt-16 grid auto-rows-[240px] sm:auto-rows-[280px] gap-3.5 sm:gap-4 md:mt-20 md:auto-rows-[340px] md:grid-cols-12 md:gap-5">
        <AnimatePresence mode="popLayout">
          {list.map((s, i) =>
          <motion.li
            layout
            key={s.slug}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
            className={SPANS[i % SPANS.length]}>
            
              <Link to={`/story/${s.slug}`} className="group relative block h-full overflow-hidden rounded-[24px] bg-ink">
                <img src={s.image} alt={s.imageAlt || s.title || 'Towncrier archival story'} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-105" />
                <div className="absolute inset-0 bg-black/35 transition-colors duration-200 group-hover:bg-black/50" />
                <div className="absolute left-4 top-4 flex gap-1.5">
                  <span className="rounded-full bg-white/90 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-ink">{s.categories[0]}</span>
                  {s.isNew && s.status === 'published' && <span className="rounded-full bg-crier px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-white">New</span>}
                </div>
                <span className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-ink opacity-0 transition-[opacity,transform] duration-200 group-hover:rotate-45 group-hover:opacity-100">
                  <ArrowUpRightIcon className="h-4 w-4" />
                </span>
                <div className="absolute inset-x-0 bottom-0 p-5 text-white md:p-6">
                  <p className="font-mono text-[11px] uppercase tracking-widest text-white/75">{s.period}</p>
                  <h3 className={`mt-1.5 font-tight font-bold leading-[1.02] tracking-tight ${i % SPANS.length === 0 ? 'text-4xl md:text-5xl' : 'text-2xl md:text-3xl'}`}>{s.title}</h3>
                </div>
              </Link>
            </motion.li>
          )}
        </AnimatePresence>
      </motion.ul>
      {list.length === 0 && <p className="mt-10 text-stone">Nothing here yet. Request it?</p>}
    </section>);

}