import React, { useMemo, useState } from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Two truths and a lie: find the claim that isn't real. */
export function GameTwoTruths({ story }: TemplateProps) {
  const set = useMemo(() => {
    const truths = story.claims.filter((c) => c.real).slice(0, 2);
    const lie = story.claims.find((c) => !c.real);
    const items = lie ? [truths[0], lie, truths[1]].filter(Boolean) : truths;
    return items;
  }, [story.claims]);
  const [pick, setPick] = useState<number | null>(null);
  return (
    <section className="w-full bg-white px-6 py-16 text-ink md:px-14 md:py-20">
      <h2 className="font-anton text-5xl uppercase leading-none md:text-7xl">Two truths <span className="text-crier">&amp; a lie</span></h2>
      <p className="mt-2 text-stone">Tap the one that isn’t true.</p>
      <ul className="mt-8 grid gap-4 md:grid-cols-3">
        {set.map((c, i) => {
          const revealed = pick !== null;
          return (
            <li key={c.text}>
              <button type="button" onClick={() => setPick(i)} disabled={revealed} className={`flex h-full min-h-[200px] w-full flex-col rounded-[24px] p-6 text-left transition-colors duration-150 ${revealed ? c.real ? 'bg-crierlight' : 'bg-tc-tomato' : 'bg-paperwhite hover:bg-crierlight'} ${pick === i ? 'ring-4 ring-ink' : ''}`}>
                <span className="font-tight text-xl font-bold leading-snug">{c.text}</span>
                {revealed && <span className="mt-auto pt-4 text-sm"><span className="font-mono text-xs font-bold">{c.real ? 'TRUE' : 'THE LIE'}</span> · {c.why}</span>}
              </button>
            </li>);

        })}
      </ul>
      {pick !== null && <p className="mt-6 font-tight text-2xl font-bold">{set[pick].real ? 'Fooled you. That one’s real!' : 'Spotted it!'} <button type="button" onClick={() => setPick(null)} className="ml-2 text-base underline">Reset</button></p>}
    </section>);

}