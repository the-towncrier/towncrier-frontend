import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { RouteMap } from '../kit/RouteMap';

/** An old sea chart reimagined: cream paper, compass rose, rhumb lines in blue. */
export function MapChart({ story }: TemplateProps) {
  return (
    <section className="w-full bg-canvas px-6 py-16 md:px-14 md:py-20">
      <div className="relative overflow-hidden border-2 border-crier p-4">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden>
          {Array.from({ length: 16 }).map((_, i) => {
            const a = i / 16 * Math.PI * 2;
            return <line key={i} x1="80" y1="78" x2={80 + Math.cos(a) * 140} y2={78 + Math.sin(a) * 140} stroke="#1f3c88" strokeOpacity="0.18" strokeWidth="0.2" />;
          })}
        </svg>
        <svg viewBox="0 0 80 80" className="absolute bottom-6 right-6 h-24 w-24" aria-hidden>
          <circle cx="40" cy="40" r="30" fill="none" stroke="#1f3c88" strokeWidth="1.5" />
          <path d="M40 4 L46 40 L40 76 L34 40 Z" fill="#1f3c88" />
          <path d="M4 40 L40 34 L76 40 L40 46 Z" fill="#1f3c88" fillOpacity="0.5" />
          <text x="37" y="3" fontSize="7" fill="#1f3c88" fontFamily="Instrument Serif">N</text>
        </svg>
        <p className="relative font-serif text-4xl italic text-crier md:text-6xl">Carta of {story.short}</p>
        <RouteMap places={story.places} line="#c8331a" dot="#1f3c88" grid="#c9bfa6" label="#1f3c88" className="relative mt-6 h-[400px]" />
        <p className="relative mt-4 font-mono text-[10px] text-crier/70">{story.routeNote}</p>
      </div>
    </section>);

}