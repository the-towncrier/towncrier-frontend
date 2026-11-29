import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Each number gets its own full-width colour band. */
export function StatsBands({ story }: TemplateProps) {
  const tones = ['bg-crier text-white', 'bg-crierlight text-ink', 'bg-white text-ink', 'bg-crierdeep text-white'];
  return (
    <section className="w-full">
      {story.stats.map((s, i) =>
      <div key={s.label} className={`flex flex-wrap items-baseline justify-between gap-4 px-6 py-8 md:px-14 ${tones[i % tones.length]}`}>
          <p className="font-anton text-7xl leading-none md:text-9xl">{s.value}</p>
          <p className="max-w-sm text-lg md:text-right">{s.label}</p>
        </div>
      )}
    </section>);

}