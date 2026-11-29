import React, { useState } from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** "Which one is older?" A quick guess before the reveal. */
export function CompareGuessOlder({ story }: TemplateProps) {
  const c = story.compare;
  const options = [
  { side: c.now, older: false },
  { side: c.then, older: true }];

  const [pick, setPick] = useState<number | null>(null);
  return (
    <section className="w-full bg-crierlight px-6 py-16 text-ink md:px-14 md:py-20">
      <h2 className="font-anton text-5xl uppercase leading-none md:text-7xl">Which is older?</h2>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {options.map((o, i) =>
        <button key={o.side.year} type="button" onClick={() => setPick(i)} disabled={pick !== null} className={`relative overflow-hidden rounded-[24px] text-left ring-offset-4 ring-offset-tc-sun ${pick !== null && o.older ? 'ring-4 ring-crier' : ''}`}>
            <img src={o.side.image} alt={pick !== null ? o.side.caption : `Option ${i + 1}`} className="h-[320px] w-full object-cover" />
            {pick !== null &&
          <span className="absolute bottom-0 left-0 right-0 bg-white/95 p-4">
                <span className="font-anton text-3xl text-crier">{o.side.year}</span>
                <span className="block text-sm">{o.side.caption}</span>
              </span>
          }
          </button>
        )}
      </div>
      {pick !== null &&
      <p className="mt-6 font-tight text-2xl font-bold">{options[pick].older ? 'Correct!' : 'Nope, the other one.'} <button type="button" onClick={() => setPick(null)} className="ml-3 text-base underline">Try again</button></p>
      }
    </section>);

}