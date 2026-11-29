import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Closes on the story's numbers: the lead figure large, the rest in a quiet row. */
export function EndingByTheNumbers({ story }: TemplateProps) {
  const [lead, ...rest] = story.stats;
  return (
    <section className="w-full bg-crier px-6 py-16 text-white md:px-14 md:py-20">
      <p className="font-mono text-xs text-criersoft">The story by the numbers</p>
      <div className="mt-6 grid gap-10 md:grid-cols-12 md:items-end">
        <div className="md:col-span-6">
          <p className="font-anton text-8xl leading-none md:text-9xl">{lead.value}</p>
          <p className="mt-3 max-w-sm text-lg text-white/85">{lead.label}</p>
        </div>
        <dl className="grid grid-cols-2 gap-6 border-t border-white/25 pt-6 md:col-span-6">
          {rest.slice(0, 4).map((s) =>
          <div key={s.label}>
              <dt className="font-anton text-4xl">{s.value}</dt>
              <dd className="mt-1 text-sm text-criersoft">{s.label}</dd>
            </div>
          )}
        </dl>
      </div>
    </section>);

}