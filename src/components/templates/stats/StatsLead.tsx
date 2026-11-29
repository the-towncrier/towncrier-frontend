import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { ACCENTS } from '../../../utils/storyAccent';

/** One number wins; the rest support it. */
export function StatsLead({ story }: TemplateProps) {
  const a = ACCENTS[story.accent];
  const [lead, ...rest] = story.stats;
  return (
    <section className="grid w-full gap-10 bg-crierdeep px-6 py-16 text-bone md:grid-cols-12 md:px-14 md:py-20">
      <div className="md:col-span-7">
        <p className={`font-anton text-[22vw] leading-[0.82] md:text-[200px] ${a.onDark}`}>{lead.value}</p>
        <p className="mt-4 max-w-md text-xl leading-snug">{lead.label}</p>
      </div>
      <ul className="divide-y divide-line self-end border-y border-line md:col-span-5">
        {rest.map((s) =>
        <li key={s.label} className="flex items-baseline gap-5 py-5">
            <span className="w-28 shrink-0 font-anton text-4xl leading-none">{s.value}</span>
            <span className="text-sm leading-snug text-bone/65">{s.label}</span>
          </li>
        )}
      </ul>
    </section>);

}