import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { ACCENTS } from '../../../utils/storyAccent';

/** Figures set inside echoing rings, borrowed from the Towncrier ripple mark. */
export function StatsRings({ story }: TemplateProps) {
  const a = ACCENTS[story.accent];
  return (
    <section className="w-full bg-char px-6 py-16 text-bone md:px-14 md:py-20">
      <ul className="grid grid-cols-2 gap-8 md:grid-cols-4">
        {story.stats.map((s) =>
        <li key={s.label} className="text-center">
            <div className="relative mx-auto flex aspect-square max-w-[220px] items-center justify-center">
              <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full" aria-hidden>
                {[96, 78, 60].map((r, i) =>
              <circle key={r} cx="100" cy="100" r={r} fill="none" stroke={story.accent === 'crier' ? '#9db4f0' : a.hex} strokeWidth={i === 2 ? 4 : 2} strokeOpacity={1 - i * 0.3} />
              )}
              </svg>
              <span className="relative font-anton text-4xl leading-none md:text-5xl">{s.value}</span>
            </div>
            <p className="mx-auto mt-4 max-w-[200px] text-sm leading-snug text-bone/65">{s.label}</p>
          </li>
        )}
      </ul>
    </section>);

}