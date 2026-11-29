import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Round achievement badges with a ribbon label. */
export function StatsBadges({ story }: TemplateProps) {
  return (
    <section className="w-full bg-crierlight px-6 py-16 md:px-14 md:py-20">
      <ul className="flex flex-wrap justify-center gap-10">
        {story.stats.map((s, i) =>
        <li key={s.label} className="flex w-48 flex-col items-center text-center">
            <span className={`flex h-40 w-40 items-center justify-center rounded-full border-[6px] border-white font-anton text-4xl shadow-[0_0_0_4px_#1f3c88] ${i % 2 ? 'bg-white text-crier' : 'bg-crier text-white'}`}>{s.value}</span>
            <span className="-mt-4 rounded-[6px] bg-ink px-4 py-1.5 text-xs font-semibold text-white">{s.label}</span>
          </li>
        )}
      </ul>
    </section>);

}