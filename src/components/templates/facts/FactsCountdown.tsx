import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** A countdown to the best fact: the list counts down to number one. */
export function FactsCountdown({ story }: TemplateProps) {
  const list = [...story.facts].reverse();
  return (
    <section className="w-full bg-white px-6 py-16 text-ink md:px-14 md:py-20">
      <h2 className="font-tight text-4xl font-extrabold tracking-[-0.05em] md:text-5xl">Countdown to the wildest fact</h2>
      <ol className="mt-10 space-y-3">
        {list.map((f, k) => {
          const rank = list.length - k;
          const top = rank === 1;
          return (
            <li key={f.hook} className={`grid items-center gap-4 rounded-[22px] p-5 md:grid-cols-[110px_1fr] ${top ? 'bg-crier text-white' : 'bg-crierlight'}`}>
              <span className={`font-anton text-6xl leading-none ${top ? 'text-tc-sun' : 'text-crier'}`}>#{rank}</span>
              <span><span className="block font-tight text-xl font-bold">{f.hook}</span><span className={top ? 'text-white/80' : 'text-stone'}>{f.reveal}</span></span>
            </li>);

        })}
      </ol>
    </section>);

}