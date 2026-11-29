import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { ACCENTS } from '../../../utils/storyAccent';

/** A ruled row of figures. Calm and factual. */
export function StatsRow({ story }: TemplateProps) {
  const a = ACCENTS[story.accent];
  return (
    <section className="w-full bg-white px-6 py-16 text-ink md:px-14 md:py-20">
      <p className={`font-mono text-xs ${a.onLight}`}>{story.short} by the numbers</p>
      <dl className="mt-8 grid grid-cols-2 border-t-2 border-ink md:grid-cols-4">
        {story.stats.map((s, i) =>
        <div key={s.label} className={`flex flex-col py-6 pr-4 ${i % 2 ? 'pl-4 md:pl-6' : ''} ${i > 0 ? 'md:border-l md:border-hair md:pl-6' : ''}`}>
            <dt className="order-2 mt-3 text-sm leading-snug text-stone">{s.label}</dt>
            <dd className="font-tight text-5xl font-extrabold tracking-[-0.05em] md:text-6xl">{s.value}</dd>
          </div>
        )}
      </dl>
    </section>);

}