import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** A hairline grid, numbers in serif. Quiet and editorial. */
export function StatsMinimal({ story }: TemplateProps) {
  return (
    <section className="w-full bg-white px-6 py-16 text-ink md:px-14 md:py-20">
      <dl className="grid border-l border-t border-hair md:grid-cols-[repeat(auto-fit,minmax(220px,1fr))]">
        {story.stats.map((s) =>
        <div key={s.label} className="border-b border-r border-hair p-6">
            <dd className="font-serif text-6xl text-crier">{s.value}</dd>
            <dt className="mt-3 text-sm text-stone">{s.label}</dt>
          </div>
        )}
      </dl>
    </section>);

}