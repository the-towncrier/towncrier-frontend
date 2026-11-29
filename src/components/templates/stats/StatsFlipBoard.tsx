import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Split-flap departure-board characters. */
export function StatsFlipBoard({ story }: TemplateProps) {
  return (
    <section className="w-full bg-ink px-6 py-16 md:px-14 md:py-20">
      <ul className="space-y-4">
        {story.stats.map((s) =>
        <li key={s.label} className="flex flex-wrap items-center gap-4">
            <span className="flex gap-1">
              {s.value.split('').map((c, i) =>
            <span key={i} className="relative flex h-16 w-11 items-center justify-center rounded-[6px] bg-char font-mono text-3xl font-bold text-tc-sun md:h-20 md:w-14 md:text-4xl">
                  {c}
                  <span className="absolute inset-x-0 top-1/2 h-px bg-ink" aria-hidden />
                </span>
            )}
            </span>
            <span className="font-mono text-sm uppercase text-bone/70">{s.label}</span>
          </li>
        )}
      </ul>
    </section>);

}