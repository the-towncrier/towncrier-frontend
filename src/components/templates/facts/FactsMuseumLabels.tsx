import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Facts as small museum wall labels on a quiet wall. */
export function FactsMuseumLabels({ story }: TemplateProps) {
  return (
    <section className="w-full bg-canvas px-6 py-16 md:px-14 md:py-20">
      <ul className="grid gap-8 md:grid-cols-3">
        {story.facts.map((f, i) =>
        <li key={f.hook} className="bg-white p-5 shadow-[0_2px_0_rgba(0,0,0,0.06)]">
            <p className="font-tight text-base font-bold text-ink">{f.hook}</p>
            <p className="mt-1 font-mono text-[10px] text-stone">{story.place} · {story.period} · Note {i + 1}</p>
            <p className="mt-3 text-sm leading-relaxed text-ink/80">{f.reveal}</p>
          </li>
        )}
      </ul>
    </section>);

}