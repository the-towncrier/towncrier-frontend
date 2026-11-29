import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** A clean KPI panel: one primary metric, supporting metrics beside. */
export function StatsDashboard({ story }: TemplateProps) {
  const [lead, ...rest] = story.stats;
  return (
    <section className="w-full bg-crierlight px-6 py-16 md:px-14 md:py-20">
      <div className="grid gap-3 rounded-[28px] bg-white p-3 md:grid-cols-3">
        <div className="rounded-[22px] bg-crier p-8 text-white md:row-span-2">
          <p className="font-mono text-xs text-criersoft">Headline figure</p>
          <p className="mt-6 font-anton text-7xl leading-none md:text-8xl">{lead.value}</p>
          <p className="mt-3 text-white/85">{lead.label}</p>
        </div>
        {rest.map((s) =>
        <div key={s.label} className="rounded-[22px] border border-hair p-6">
            <p className="text-sm text-stone">{s.label}</p>
            <p className="mt-2 font-tight text-4xl font-extrabold tracking-[-0.04em] text-ink">{s.value}</p>
          </div>
        )}
      </div>
    </section>);

}