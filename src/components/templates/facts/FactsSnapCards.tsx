import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Big swipeable fact cards in alternating brand colours. */
export function FactsSnapCards({ story }: TemplateProps) {
  const tones = ['bg-crier text-white', 'bg-criersoft text-ink', 'bg-ink text-bone', 'bg-white text-ink'];
  return (
    <section className="w-full bg-crierlight py-16 md:py-20">
      <ul className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-4 md:px-14">
        {story.facts.map((f, i) =>
        <li key={f.hook} className={`flex h-[360px] w-[80%] max-w-[380px] shrink-0 snap-center flex-col rounded-[32px] p-8 ${tones[i % tones.length]}`}>
            <span className="font-anton text-6xl leading-none opacity-30">{i + 1}</span>
            <p className="mt-auto font-tight text-2xl font-bold leading-tight">{f.hook}</p>
            <p className="mt-2 text-sm opacity-80">{f.reveal}</p>
          </li>
        )}
      </ul>
    </section>);

}