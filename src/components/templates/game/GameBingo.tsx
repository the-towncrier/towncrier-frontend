import React, { useMemo, useState } from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Story bingo: tick names, places and words as you spot them in the story. */
export function GameBingo({ story }: TemplateProps) {
  const cells = useMemo(() => {
    const pool = [...story.people.map((p) => p.name), ...story.places.map((p) => p.name), ...story.terms.map((t) => t.term), ...story.timeline.map((e) => e.year)];
    const out = pool.slice(0, 8);
    while (out.length < 8) out.push(story.short);
    return [...out.slice(0, 4), 'FREE', ...out.slice(4, 8)];
  }, [story]);
  const [on, setOn] = useState<number[]>([4]);
  const lines = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
  const bingo = lines.some((l) => l.every((x) => on.includes(x)));
  return (
    <section className="w-full bg-crierlight px-6 py-16 md:py-20">
      <div className="mx-auto max-w-md text-center">
        <h2 className="font-anton text-6xl uppercase text-ink">{bingo ? 'Bingo!' : 'Story bingo'}</h2>
        <div className="mt-6 grid grid-cols-3 gap-2">
          {cells.map((c, i) =>
          <button key={i} type="button" disabled={i === 4} onClick={() => setOn((o) => o.includes(i) ? o.filter((x) => x !== i) : [...o, i])} aria-pressed={on.includes(i)} className={`flex aspect-square items-center justify-center rounded-[16px] p-2 font-tight text-sm font-bold leading-tight transition-colors duration-150 ${on.includes(i) ? 'bg-crier text-white' : 'bg-white text-ink hover:bg-crierlight'}`}>{c}</button>
          )}
        </div>
        <p className="mt-4 text-sm text-ink/70">Tick each one as it comes up in the story.</p>
      </div>
    </section>);

}