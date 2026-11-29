import React, { useState } from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { RouteMap } from '../kit/RouteMap';

/** Tap a stop and the map zooms in on it. */
export function MapZoom({ story }: TemplateProps) {
  const [i, setI] = useState<number | null>(null);
  const p = i !== null ? story.places[i] : null;
  return (
    <section className="w-full bg-ink px-6 py-16 text-bone md:px-14 md:py-20">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 className="font-tight text-4xl font-extrabold tracking-[-0.05em]">{p ? p.name : 'Tap a place to zoom'}</h2>
        {p && <button type="button" onClick={() => setI(null)} className="rounded-full border border-line px-4 py-2 text-sm">Zoom out</button>}
      </div>
      <div className="mt-6 h-[440px] overflow-hidden rounded-[24px] bg-char">
        <div className="h-full w-full transition-transform duration-300 ease-out" style={{ transform: p ? 'scale(2.2)' : 'scale(1)', transformOrigin: p ? `${p.x}% ${p.y}%` : 'center' }}>
          <RouteMap places={story.places} active={i ?? -1} onPick={setI} line="#9db4f0" dot="#9db4f0" grid="#2c3342" label="#f1f2f4" className="h-full" />
        </div>
      </div>
      <p className="mt-4 min-h-[1.5em] text-bone/70" aria-live="polite">{p?.note}</p>
    </section>);

}