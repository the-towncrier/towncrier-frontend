import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Legacy titles stacked as giant type, alternating colour. */
export function LegacyBigWords({ story }: TemplateProps) {
  return (
    <section className="w-full bg-white px-6 py-16 md:px-14 md:py-20">
      {story.legacy.map((l, i) =>
      <div key={l.title} className="grid items-end gap-4 border-b border-hair py-5 md:grid-cols-[1.4fr_1fr]">
          <p className={`font-anton text-5xl uppercase leading-[0.9] md:text-7xl ${i % 2 ? 'text-ink' : 'text-crier'}`}>{l.title}</p>
          <p className="text-stone">{l.body}</p>
        </div>
      )}
    </section>);

}