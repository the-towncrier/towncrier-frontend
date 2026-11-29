import React, { useState } from 'react';
import { TemplateProps } from '../../../types/aiStory';

const DEFAULT_THEN = 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=1200&auto=format&fit=crop&q=80';
const DEFAULT_NOW = 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1200&auto=format&fit=crop&q=80';

/** Drag the handle to wipe between then and now. */
export function CompareSlider({ story }: TemplateProps) {
  const c = story.compare || {
    subject: story.title,
    then: { image: story.image || DEFAULT_THEN, year: story.year || 'Historic', caption: 'Historical perspective' },
    now: { image: DEFAULT_NOW, year: 'Today', caption: 'Modern perspective' },
  };

  const [pos, setPos] = useState(50);
  const thenImg = c.then?.image || story.image || DEFAULT_THEN;
  const nowImg = (c.now?.image && c.now.image !== thenImg)
    ? c.now.image
    : (story.photos?.find((p) => p.src && p.src !== thenImg)?.src || DEFAULT_NOW);

  return (
    <section className="w-full bg-ink px-6 py-16 text-bone md:px-14 md:py-20">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 className="font-tight text-4xl font-extrabold tracking-[-0.05em] md:text-5xl">{c.subject}</h2>
        <p className="font-mono text-xs text-criersoft">{c.then?.year || 'Then'} ⇄ {c.now?.year || 'Today'}</p>
      </div>
      <div className="relative mt-8 h-[420px] overflow-hidden rounded-[24px] bg-[#0c101c] md:h-[540px]">
        <img
          src={nowImg}
          alt={c.now?.caption || 'Modern day'}
          onError={(e) => {
            const el = e.currentTarget as HTMLImageElement;
            if (el.src !== DEFAULT_NOW) el.src = DEFAULT_NOW;
          }}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          <img
            src={thenImg}
            alt={c.then?.caption || 'Historical record'}
            onError={(e) => {
              const el = e.currentTarget as HTMLImageElement;
              if (el.src !== DEFAULT_THEN) el.src = DEFAULT_THEN;
            }}
            className="h-full w-full object-cover"
          />
        </div>
        <div className="pointer-events-none absolute inset-y-0 w-1 -translate-x-1/2 bg-white shadow-xl" style={{ left: `${pos}%` }}>
          <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-crier font-mono text-xs text-white shadow-lg">⇄</span>
        </div>
        <span className="absolute left-4 top-4 rounded-full bg-ink/80 px-3 py-1 font-mono text-xs">{c.then?.year || 'Historic'}</span>
        <span className="absolute right-4 top-4 rounded-full bg-crier px-3 py-1 font-mono text-xs text-white">{c.now?.year || 'Today'}</span>
        <input type="range" min={0} max={100} value={pos} onChange={(e) => setPos(Number(e.target.value))} aria-label="Compare then and now" className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0" />
      </div>
    </section>
  );
}