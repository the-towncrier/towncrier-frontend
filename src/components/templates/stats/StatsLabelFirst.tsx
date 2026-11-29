import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Flips the usual order: the meaning is large, the number a blue tag. */
export function StatsLabelFirst({ story }: TemplateProps) {
  return (
    <section className="w-full bg-white px-6 py-16 text-ink md:px-14 md:py-20">
      <ul className="space-y-6">
        {story.stats.map((s) =>
        <li key={s.label} className="flex flex-wrap items-baseline gap-4 border-b border-hair pb-6">
            <span className="rounded-full bg-crier px-4 py-1.5 font-mono text-sm text-white">{s.value}</span>
            <span className="font-tight text-3xl font-bold tracking-[-0.03em] md:text-4xl">{s.label}</span>
          </li>
        )}
      </ul>
    </section>);

}