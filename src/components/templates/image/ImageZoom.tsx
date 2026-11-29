import React, { useState } from 'react';
import { ZoomInIcon, ZoomOutIcon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';

/** Click anywhere to zoom into that spot. */
export function ImageZoom({ story }: TemplateProps) {
  const [zoom, setZoom] = useState<{x: number;y: number;} | null>(null);
  const p = story.photos?.[2] ?? story.photos?.[0] ?? { src: story.image, caption: story.title };
  return (
    <section className="w-full bg-ink px-6 py-16 text-bone md:px-14 md:py-20">
      <div className="flex items-center justify-between">
        <h2 className="font-tight text-3xl font-extrabold tracking-[-0.04em] md:text-4xl">Look closer</h2>
        <p className="inline-flex items-center gap-2 font-mono text-xs text-criersoft">{zoom ? <ZoomOutIcon className="h-4 w-4" /> : <ZoomInIcon className="h-4 w-4" />} {zoom ? 'Click to zoom out' : 'Click to zoom in'}</p>
      </div>
      <button
        type="button"
        onClick={(e) => {
          if (zoom) return setZoom(null);
          const r = e.currentTarget.getBoundingClientRect();
          setZoom({ x: (e.clientX - r.left) / r.width * 100, y: (e.clientY - r.top) / r.height * 100 });
        }}
        className={`mt-6 block h-[460px] w-full overflow-hidden rounded-[24px] md:h-[560px] ${zoom ? 'cursor-zoom-out' : 'cursor-zoom-in'}`}
        aria-label={zoom ? 'Zoom out' : 'Zoom in'}>
        
        <img src={p.src} alt={p.caption} className="h-full w-full object-cover transition-transform duration-300 ease-out" style={{ transform: zoom ? 'scale(2.4)' : 'scale(1)', transformOrigin: zoom ? `${zoom.x}% ${zoom.y}%` : 'center' }} />
      </button>
      <p className="mt-3 text-sm text-bone/60">{p.caption}</p>
    </section>);

}