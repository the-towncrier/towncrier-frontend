import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** The story at the centre, its effects spreading outward like ripples. */
export function LegacyRipples({ story }: TemplateProps) {
  return (
    <section className="relative w-full overflow-hidden bg-crier px-6 py-20 text-white md:px-14 md:py-24">
      <div className="pointer-events-none absolute -right-40 top-1/2 hidden -translate-y-1/2 md:block" aria-hidden>
        {[200, 360, 520, 680].map((s) =>
        <span key={s} className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/20" style={{ width: s, height: s }} />
        )}
        <span className="absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full bg-tc-sun" />
      </div>
      <div className="relative max-w-3xl">
        <p className="font-mono text-xs text-criersoft">{story.year} → today</p>
        <h2 className="mt-3 font-anton text-6xl uppercase leading-[0.88] md:text-8xl">The ripple effect</h2>
        <ul className="mt-10 space-y-6">
          {story.legacy.map((l, i) =>
          <li key={l.title} className="flex gap-5" style={{ paddingLeft: `${i * 24}px` }}>
              <span className="mt-2 h-3 w-3 shrink-0 rounded-full border-2 border-tc-sun" />
              <div>
                <p className="font-tight text-2xl font-bold tracking-tight">{l.title}</p>
                <p className="text-white/75">{l.body}</p>
              </div>
            </li>
          )}
        </ul>
      </div>
    </section>);

}