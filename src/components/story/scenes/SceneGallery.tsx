import { useRef, useState, useEffect } from 'react';
import { GalleryItem } from '../../../types/story';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface SceneGalleryProps {
  title: string;
  items: GalleryItem[];
}

const SHAPES = {
  tall: 'h-[58vh] max-h-[520px] aspect-[3/4]',
  wide: 'h-[48vh] max-h-[460px] aspect-[16/10]',
  square: 'h-[44vh] max-h-[420px] aspect-square',
};

export function SceneGallery({ title, items }: SceneGalleryProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollLeftStart = useRef(0);

  const checkScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setCanScrollLeft(scrollLeft > 10);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  useEffect(() => {
    checkScroll();
    window.addEventListener('resize', checkScroll);
    return () => window.removeEventListener('resize', checkScroll);
  }, [items]);

  const scrollByAmount = (offset: number) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: offset, behavior: 'smooth' });
    }
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!scrollRef.current) return;
    isDragging.current = true;
    startX.current = e.pageX - scrollRef.current.offsetLeft;
    scrollLeftStart.current = scrollRef.current.scrollLeft;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging.current || !scrollRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startX.current) * 1.5;
    scrollRef.current.scrollLeft = scrollLeftStart.current - walk;
    checkScroll();
  };

  const handleMouseUp = () => {
    isDragging.current = false;
  };

  const handleWheel = (e: React.WheelEvent) => {
    if (scrollRef.current && Math.abs(e.deltaX) === 0 && Math.abs(e.deltaY) > 0) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      const atStart = scrollLeft <= 0 && e.deltaY < 0;
      const atEnd = scrollLeft >= scrollWidth - clientWidth - 1 && e.deltaY > 0;
      if (!atStart && !atEnd) {
        scrollRef.current.scrollLeft += e.deltaY;
        checkScroll();
      }
    }
  };

  return (
    <section className="relative flex min-h-[90vh] flex-col justify-center py-16 md:py-24">
      {/* Title & Scroll Controls */}
      <div className="mb-6 flex items-center justify-between px-6 md:px-16">
        <h2 className="font-display text-5xl leading-none md:text-7xl">{title}</h2>
        
        <div className="hidden sm:flex items-center gap-2">
          <button
            onClick={() => scrollByAmount(-400)}
            disabled={!canScrollLeft}
            aria-label="Scroll left"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white backdrop-blur transition-all hover:bg-white/15 disabled:opacity-30 disabled:hover:bg-white/5 cursor-pointer disabled:cursor-default"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            onClick={() => scrollByAmount(400)}
            disabled={!canScrollRight}
            aria-label="Scroll right"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white backdrop-blur transition-all hover:bg-white/15 disabled:opacity-30 disabled:hover:bg-white/5 cursor-pointer disabled:cursor-default"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Freely scrollable track */}
      <div
        ref={scrollRef}
        onScroll={checkScroll}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onWheel={handleWheel}
        className="flex items-end gap-5 overflow-x-auto px-6 pb-6 pt-2 md:gap-8 md:px-16 cursor-grab active:cursor-grabbing select-none scroll-smooth [scrollbar-width:thin] [scrollbar-color:rgba(255,255,255,0.2)_transparent]"
      >
        {items.map((it) => (
          <figure key={it.src + it.caption} className="shrink-0 transition-transform duration-200">
            <div className={`overflow-hidden rounded-[18px] shadow-2xl ${SHAPES[it.shape ?? 'tall']}`}>
              <img
                src={it.src}
                alt={it.alt}
                loading="lazy"
                decoding="async"
                draggable={false}
                className={`h-full w-full object-cover transition-transform duration-500 hover:scale-105 pointer-events-none ${
                  it.treatment === 'archival' ? 'archival' : it.treatment === 'sepia' ? 'sepia-img' : ''
                }`}
              />
            </div>
            <figcaption className="mt-3 max-w-[16rem] text-sm opacity-75 font-sans leading-relaxed">
              {it.caption}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}