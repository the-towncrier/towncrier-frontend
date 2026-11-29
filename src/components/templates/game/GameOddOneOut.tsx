import React, { useMemo, useState } from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Three real items from the story, one that doesn't belong. Find the odd one out. */
export function GameOddOneOut({ story }: TemplateProps) {
  const set = useMemo(() => {
    const real = story.places.slice(0, 3).map((p) => p.name);
    while (real.length < 3) real.push(story.terms[real.length % story.terms.length].term);
    const fake = 'Atlantis';
    const all = [...real, fake];
    return { all: [all[1], fake, all[0], all[2]], fake };
  }, [story]);
  const [pick, setPick] = useState<string | null>(null);
  return (
    <section className="w-full bg-crierlight px-6 py-16 md:px-14 md:py-20">
      <h2 className="font-anton text-5xl uppercase text-ink md:text-6xl">Odd one out</h2>
      <p className="mt-1 text-ink/70">Three are in this story. One isn’t.</p>
      <ul className="mt-8 grid gap-3 sm:grid-cols-2 md:grid-cols-4">
        {set.all.map((x) =>
        <li key={x}><button type="button" disabled={!!pick} onClick={() => setPick(x)} className={`flex h-32 w-full items-center justify-center rounded-[22px] p-4 text-center font-tight text-xl font-bold transition-colors duration-150 ${pick && x === set.fake ? 'bg-crier text-white' : pick === x ? 'bg-tc-tomato text-ink' : 'bg-white text-ink hover:bg-crierlight'}`}>{x}</button></li>
        )}
      </ul>
      {pick && <p className="mt-5 font-tight text-xl font-bold text-ink">{pick === set.fake ? 'Got it: Atlantis is a legend, not part of this story.' : 'That one is in the story. The odd one out was Atlantis.'} <button type="button" onClick={() => setPick(null)} className="ml-2 text-base underline">Reset</button></p>}
    </section>);

}