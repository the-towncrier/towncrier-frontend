import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Each number takes over the screen as you scroll. */
export function StatsStickyScroll({ story }: TemplateProps) {
  const tones = ['bg-crier text-white', 'bg-crierlight text-ink', 'bg-crierdeep text-white', 'bg-white text-ink'];
  return (
    <section className="w-full">
      {story.stats.map((s, i) =>
      <div key={s.label} className={`sticky top-0 flex min-h-[420px] flex-col justify-center px-6 md:px-14 ${tones[i % tones.length]}`}>
          <p className="font-anton text-[26vw] leading-[0.85] md:text-[220px]">{s.value}</p>
          <p className="mt-2 max-w-xl font-serif text-3xl italic">{s.label}</p>
        </div>
      )}
    </section>);

}