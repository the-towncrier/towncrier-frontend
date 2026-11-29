import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Each fact pinned to a year from the timeline. */
export function FactsDated({ story }: TemplateProps) {
  return (
    <section className="w-full bg-white px-6 py-16 text-ink md:px-14 md:py-20">
      <ul className="divide-y divide-hair border-y border-hair">
        {story.facts.map((f, i) =>
        <li key={f.hook} className="grid gap-4 py-6 md:grid-cols-[160px_1fr]">
            <span className="font-anton text-4xl text-crier">{story.timeline[i % story.timeline.length]?.year}</span>
            <span><span className="block font-tight text-xl font-bold">{f.hook}</span><span className="text-stone">{f.reveal}</span></span>
          </li>
        )}
      </ul>
    </section>);

}