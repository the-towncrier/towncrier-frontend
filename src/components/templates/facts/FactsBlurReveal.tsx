import React, { useState } from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Reveals are blurred until tapped. Curiosity, rewarded. */
export function FactsBlurReveal({ story }: TemplateProps) {
  const [seen, setSeen] = useState<number[]>([]);
  return (
    <section className="w-full bg-ink px-6 py-16 text-bone md:px-14 md:py-20">
      <h2 className="font-tight text-4xl font-extrabold tracking-[-0.05em] md:text-5xl">Tap to unblur</h2>
      <ul className="mt-10 grid gap-4 md:grid-cols-2">
        {story.facts.map((f, i) => {
          const on = seen.includes(i);
          return (
            <li key={f.hook}>
              <button type="button" onClick={() => setSeen((v) => on ? v : [...v, i])} aria-pressed={on} className="w-full rounded-[24px] bg-char p-6 text-left">
                <p className="font-mono text-xs text-criersoft">{String(i + 1).padStart(2, '0')}</p>
                <p className="mt-2 font-tight text-2xl font-bold tracking-tight">{f.hook}</p>
                <p className={`mt-3 text-lg text-bone/75 transition-[filter] duration-300 ${on ? '' : 'select-none blur-md'}`} aria-hidden={!on}>{f.reveal}</p>
              </button>
            </li>);

        })}
      </ul>
      <p className="mt-6 font-mono text-xs text-bone/50">{seen.length} / {story.facts.length} uncovered</p>
    </section>);

}