import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Numbers circled in marker, like notes in the margin. */
export function StatsHandwritten({ story }: TemplateProps) {
  return (
    <section className="w-full bg-canvas px-6 py-16 md:px-14 md:py-20">
      <ul className="grid gap-10 md:grid-cols-[repeat(auto-fit,minmax(220px,1fr))]">
        {story.stats.map((s, i) =>
        <li key={s.label} className="text-center">
            <span className="relative inline-block px-6 py-3">
              <svg viewBox="0 0 200 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full text-crier" aria-hidden><path d="M20 50 C 20 10, 180 5, 185 45 C 190 90, 30 95, 15 55 C 10 40, 40 20, 70 18" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" /></svg>
              <span className="relative font-marker text-5xl text-ink">{s.value}</span>
            </span>
            <p className="mt-3 font-marker text-lg text-crier" style={{ transform: `rotate(${i % 2 ? 2 : -2}deg)` }}>{s.label}</p>
          </li>
        )}
      </ul>
    </section>);

}