import { useRef, useState } from 'react';
import { ArrowLeftIcon, ArrowRightIcon } from 'lucide-react';
import { TimelineStop } from '../../../types/story';
import { FlowReveal } from '../kit/FlowReveal';

export function SceneTimeline({ title, items, treatment = 'none' }: {title: string;items: TimelineStop[];treatment?: 'archival' | 'sepia' | 'none';}) {
  const ref = useRef<HTMLOListElement>(null);
  const [progress, setProgress] = useState(0);
  const cls = treatment === 'archival' ? 'archival' : treatment === 'sepia' ? 'sepia-img' : '';

  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollLeftStart = useRef(0);

  const onScroll = () => {
    const el = ref.current;
    if (!el) return;
    setProgress(el.scrollLeft / Math.max(1, el.scrollWidth - el.clientWidth));
  };
  const nudge = (dir: number) => ref.current?.scrollBy({ left: dir * 360, behavior: 'smooth' });

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!ref.current) return;
    isDragging.current = true;
    startX.current = e.pageX - ref.current.offsetLeft;
    scrollLeftStart.current = ref.current.scrollLeft;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging.current || !ref.current) return;
    e.preventDefault();
    const x = e.pageX - ref.current.offsetLeft;
    const walk = (x - startX.current) * 1.5;
    ref.current.scrollLeft = scrollLeftStart.current - walk;
    onScroll();
  };

  const handleMouseUp = () => {
    isDragging.current = false;
  };

  return (
    <section className="py-12 sm:py-20 md:py-32">
      <div className="flex items-end justify-between gap-6 px-6 sm:px-10 md:px-16">
        <FlowReveal>
          <h2 className="font-display text-3xl sm:text-5xl md:text-7xl leading-none">{title}</h2>
        </FlowReveal>
        <div className="hidden gap-2 md:flex">
          <button type="button" onClick={() => nudge(-1)} aria-label="Previous" className="flex h-12 w-12 items-center justify-center rounded-full border border-current opacity-70 transition-opacity hover:opacity-100">
            <ArrowLeftIcon className="h-4 w-4" />
          </button>
          <button type="button" onClick={() => nudge(1)} aria-label="Next" className="flex h-12 w-12 items-center justify-center rounded-full bg-s-accent text-s-on-accent">
            <ArrowRightIcon className="h-4 w-4" />
          </button>
        </div>
      </div>
      <div className="mx-6 sm:mx-10 mt-8 sm:mt-10 h-px bg-current opacity-20 md:mx-16">
        <div className="h-px bg-s-accent" style={{ width: `${Math.max(6, progress * 100)}%` }} />
      </div>
      <FlowReveal>
      <ol
        ref={ref}
        onScroll={onScroll}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        className="no-scrollbar mt-6 sm:mt-8 flex snap-x snap-mandatory gap-5 sm:gap-6 overflow-x-auto pl-6 sm:pl-10 md:pl-16 pr-6 sm:pr-10 md:pr-16 pb-4 scroll-pl-6 sm:scroll-pl-10 md:scroll-pl-16 cursor-grab active:cursor-grabbing select-none"
      >
        {items.map((it) =>
          <li key={it.year + it.title} className="w-[78vw] shrink-0 snap-start sm:w-[340px]">
            <p className="font-display text-6xl leading-none text-s-accent">{it.year}</p>
            {it.image &&
            <div className="mt-5 aspect-[4/3] overflow-hidden rounded-[16px] bg-black/10">
                <img src={it.image} alt={it.alt ?? ''} loading="lazy" decoding="async" className={`h-full w-full object-cover ${cls}`} />
              </div>
            }
            <p className="mt-4 text-lg font-medium leading-snug">{it.title}</p>
          </li>
          )}
      </ol>
      </FlowReveal>
    </section>);

}