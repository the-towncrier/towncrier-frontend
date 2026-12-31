import { Link } from 'react-router-dom';
import { Story } from '../../types/story';

export function WeirdRail({ stories }: {stories: Story[];}) {
  const weird = stories.filter((s) => s.status === 'in-research');

  return (
    <section className="mx-2 sm:mx-4 overflow-hidden rounded-[28px] sm:rounded-[32px] bg-ink py-12 sm:py-16 text-canvas md:mx-6 md:py-28">
      <div className="flex items-end justify-between gap-6 px-4 sm:px-6 md:px-14">
        <h2 className="font-tight text-3xl sm:text-5xl md:text-7xl font-bold leading-[0.95] tracking-[-0.04em]">
          Wait, <span className="font-serif font-normal italic text-criersoft">what?</span>
          <br />
          <span className="text-2xl sm:text-3xl text-canvas/60 md:text-4xl">Coming soon.</span>
        </h2>
        <p className="hidden max-w-xs text-sm text-canvas/55 md:block">{weird.length} true stories in research right now. Want one sooner? Help fund it.</p>
      </div>
      <ul className="no-scrollbar mt-10 sm:mt-14 flex snap-x gap-4 sm:gap-5 overflow-x-auto px-4 sm:px-6 pb-2 md:px-14">
        {weird.map((s) =>
        <li key={s.slug} className="w-[82vw] shrink-0 snap-start sm:w-[400px]">
            <Link to={`/story/${s.slug}`} className="group block">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[20px]">
                <span className="absolute left-3 top-3 z-10 rounded-full bg-ink/70 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-canvas backdrop-blur">
                  Coming soon
                </span>
                <img src={s.image} alt={s.imageAlt || s.title || 'Towncrier archival story in research'} loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-105" />
              </div>
              <p className="mt-4 line-clamp-3 font-tight text-2xl font-semibold leading-tight tracking-tight">{s.hook}</p>
              <p className="mt-2 font-mono text-[11px] uppercase tracking-widest text-canvas/50">{s.title} · {s.period}</p>
            </Link>
          </li>
        )}
      </ul>
    </section>);

}