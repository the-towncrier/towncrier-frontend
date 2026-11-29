import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { ACCENTS } from '../../../utils/storyAccent';

/** Numbers stacked like a poster, labels tucked to the right. */
export function StatsStacked({ story }: TemplateProps) {
  const a = ACCENTS[story.accent];
  return (
    <section className={`w-full px-6 py-16 md:px-14 md:py-20 ${a.bg} ${a.on}`}>
      <ul>
        {story.stats.map((s) =>
        <li key={s.label} className="grid items-end gap-2 border-b-2 border-current py-4 md:grid-cols-12">
            <span className="font-anton text-7xl uppercase leading-[0.85] md:col-span-8 md:text-[120px]">{s.value}</span>
            <span className="text-lg font-medium leading-snug md:col-span-4 md:pb-3">{s.label}</span>
          </li>
        )}
      </ul>
    </section>);

}