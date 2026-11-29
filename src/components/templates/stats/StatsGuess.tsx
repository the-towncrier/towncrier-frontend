import React, { useState } from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { ACCENTS } from '../../../utils/storyAccent';

/** Guess first: the label shows, tap to reveal the number. */
export function StatsGuess({ story }: TemplateProps) {
  const a = ACCENTS[story.accent];
  const [shown, setShown] = useState<number[]>([]);
  return (
    <section className="w-full bg-bone px-6 py-16 text-ink md:px-14 md:py-20">
      <h2 className="font-tight text-4xl font-extrabold tracking-[-0.05em] md:text-5xl">Take a guess.</h2>
      <p className="mt-2 text-stone">Tap a card to reveal the number.</p>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {story.stats.map((s, i) => {
          const on = shown.includes(i);
          return (
            <button
              key={s.label}
              type="button"
              onClick={() => setShown((v) => on ? v.filter((x) => x !== i) : [...v, i])}
              aria-pressed={on}
              className={`flex min-h-[220px] flex-col rounded-[24px] p-6 text-left transition-[background-color,transform] duration-200 active:scale-[0.98] ${on ? `${a.bg} ${a.on}` : 'bg-white text-ink hover:bg-white/70'}`}>
              
              <span className="text-base font-medium leading-snug">{s.label}</span>
              <span className="mt-auto font-anton text-6xl leading-none">{on ? s.value : '?'}</span>
            </button>);

        })}
      </div>
    </section>);

}