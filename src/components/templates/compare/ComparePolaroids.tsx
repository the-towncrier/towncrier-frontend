import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Two prints pinned to a blue board, an arrow drawn between them. */
export function ComparePolaroids({ story }: TemplateProps) {
  const c = story.compare;
  return (
    <section className="relative w-full overflow-hidden bg-crier px-6 py-16 md:px-14 md:py-24">
      <div className="relative mx-auto flex max-w-5xl flex-col items-center gap-14 md:flex-row md:justify-between">
        {[
        { s: c.then, r: '-4deg' },
        { s: c.now, r: '3deg' }].
        map(({ s, r }) =>
        <figure key={s.year} className="w-full max-w-[380px] bg-white p-4 pb-6 shadow-[0_30px_60px_rgba(0,0,0,0.3)]" style={{ transform: `rotate(${r})` }}>
            <img src={s.image} alt={s.caption} className="h-[300px] w-full object-cover" />
            <figcaption className="mt-4 font-marker text-2xl text-ink">{s.year}</figcaption>
            <p className="text-sm text-stone">{s.caption}</p>
          </figure>
        )}
        <svg viewBox="0 0 160 80" className="absolute left-1/2 top-1/2 hidden h-20 w-40 -translate-x-1/2 -translate-y-1/2 md:block" fill="none" stroke="#ffd23d" strokeWidth="5" strokeLinecap="round" aria-hidden>
          <path d="M10 50 C 50 10, 100 10, 145 40" />
          <path d="M128 26 L146 40 L126 52" />
        </svg>
      </div>
    </section>);

}