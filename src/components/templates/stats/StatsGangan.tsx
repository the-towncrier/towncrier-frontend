import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { Gangan } from '../../mascot/Gangan';

/** Gangan presents the headline number; the rest sit beside. */
export function StatsGangan({ story }: TemplateProps) {
  const [lead, ...rest] = story.stats;
  return (
    <section className="grid w-full items-center gap-10 bg-crierlight px-6 py-16 text-ink md:grid-cols-12 md:px-14 md:py-20">
      <div className="flex items-end gap-4 md:col-span-7">
        <Gangan mood="excited" size={150} trackCursor={false} label="" />
        <div className="rounded-[28px] bg-white p-6">
          <p className="font-marker text-xl text-crier">Can you believe it?</p>
          <p className="font-anton text-7xl leading-none md:text-8xl">{lead.value}</p>
          <p className="mt-2 text-stone">{lead.label}</p>
        </div>
      </div>
      <ul className="space-y-4 md:col-span-5">
        {rest.map((s) =>
        <li key={s.label} className="flex items-baseline gap-4 border-b-2 border-ink pb-3">
            <span className="font-anton text-4xl text-crier">{s.value}</span>
            <span className="text-sm">{s.label}</span>
          </li>
        )}
      </ul>
    </section>);

}