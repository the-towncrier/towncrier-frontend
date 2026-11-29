import React, { useState } from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Labels first; tap each to reveal the number. */
export function StatsReveal({ story }: TemplateProps) {
  const [shown, setShown] = useState<string[]>([]);
  return (
    <section className="w-full bg-ink px-6 py-16 text-bone md:px-14 md:py-20">
      <h2 className="font-tight text-4xl font-extrabold tracking-[-0.05em]">Guess, then tap</h2>
      <ul className="mt-8 grid gap-3 md:grid-cols-2">
        {story.stats.map((s) => {
          const on = shown.includes(s.label);
          return (
            <li key={s.label}>
              <button type="button" onClick={() => setShown((x) => on ? x : [...x, s.label])} aria-expanded={on} className={`flex min-h-[140px] w-full flex-col justify-between rounded-[22px] p-6 text-left transition-colors duration-150 ${on ? 'bg-crier' : 'bg-char hover:bg-line'}`}>
                <span className="text-bone/80">{s.label}</span>
                <span className={`font-anton text-5xl ${on ? 'text-tc-sun' : 'text-bone/20'}`}>{on ? s.value : '???'}</span>
              </button>
            </li>);

        })}
      </ul>
    </section>);

}