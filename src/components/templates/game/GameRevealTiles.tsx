import React, { useState } from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Each right answer lifts a tile off a hidden picture. */
export function GameRevealTiles({ story }: TemplateProps) {
  const TILES = 9;
  const [open, setOpen] = useState<number[]>([]);
  const [i, setI] = useState(0);
  const [pick, setPick] = useState<number | null>(null);
  const q = story.quiz[i % story.quiz.length];
  const answer = (k: number) => {
    if (pick !== null) return;
    setPick(k);
    if (k === q.answer) setOpen((o) => [...o, ...[0, 1, 2].map((x) => (o.length + x) % TILES)].filter((v, j, a) => a.indexOf(v) === j).slice(0, TILES));
  };
  const all = open.length >= TILES;
  return (
    <section className="grid w-full items-center gap-10 bg-ink px-6 py-16 text-bone md:grid-cols-2 md:px-14 md:py-20">
      <div className="relative aspect-square w-full overflow-hidden rounded-[24px]">
        <img src={story.image} alt={all ? story.imageAlt : 'Hidden picture'} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 grid grid-cols-3 grid-rows-3 gap-1">
          {Array.from({ length: TILES }).map((_, t) =>
          <span key={t} className={`flex items-center justify-center bg-crier font-anton text-4xl text-crierdeep transition-opacity duration-300 ${open.includes(t) ? 'opacity-0' : 'opacity-100'}`}>?</span>
          )}
        </div>
      </div>
      <div>
        <p className="font-mono text-xs text-criersoft">{all ? 'Picture revealed' : `${open.length}/${TILES} tiles lifted`}</p>
        {all ?
        <><p className="mt-3 font-tight text-3xl font-bold">{story.imageAlt}</p><button type="button" onClick={() => {setOpen([]);setPick(null);}} className="mt-6 h-12 rounded-full bg-crier px-6 font-tight font-bold text-white">Play again</button></> :

        <>
            <p className="mt-3 font-tight text-2xl font-bold leading-tight">{q.q}</p>
            <ul className="mt-5 space-y-2">
              {q.options.map((o, k) => <li key={o}><button type="button" disabled={pick !== null} onClick={() => answer(k)} className={`w-full rounded-[16px] p-4 text-left transition-colors duration-150 ${pick !== null && k === q.answer ? 'bg-tc-sun text-ink' : pick === k ? 'bg-tc-tomato text-ink' : 'bg-char hover:bg-crierdeep'}`}>{o}</button></li>)}
            </ul>
            {pick !== null && <button type="button" onClick={() => {setPick(null);setI((x) => x + 1);}} className="mt-4 h-11 rounded-full bg-white px-5 font-tight font-bold text-crier">Next question</button>}
          </>
        }
      </div>
    </section>);

}