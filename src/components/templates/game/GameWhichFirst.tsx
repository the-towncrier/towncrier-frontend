import React, { useMemo, useState } from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Two events, one question: which happened first? */
export function GameWhichFirst({ story }: TemplateProps) {
  const pairs = useMemo(() => {
    const t = story.timeline;
    const out: [number, number][] = [];
    for (let i = 0; i + 1 < t.length; i += 1) out.push(i % 2 ? [i, i + 1] : [i + 1, i]);
    return out;
  }, [story.timeline]);
  const [round, setRound] = useState(0);
  const [pick, setPick] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const done = round >= pairs.length;
  const [a, b] = pairs[Math.min(round, pairs.length - 1)] ?? [0, 0];
  const earlier = Math.min(a, b);
  const choose = (idx: number) => {
    if (pick !== null) return;
    setPick(idx);
    if (idx === earlier) setScore((s) => s + 1);
  };
  return (
    <section className="w-full bg-crier px-6 py-16 text-white md:px-14 md:py-20">
      <div className="flex justify-between font-mono text-xs text-criersoft"><span>Which came first?</span><span>{score}/{pairs.length}</span></div>
      {done ?
      <div className="mt-10">
          <p className="font-anton text-7xl uppercase md:text-9xl">{score}/{pairs.length}</p>
          <button type="button" onClick={() => {setRound(0);setScore(0);setPick(null);}} className="mt-6 h-12 rounded-full bg-white px-6 font-tight font-bold text-crier">Play again</button>
        </div> :

      <>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {[a, b].map((idx) => {
            const e = story.timeline[idx];
            const right = pick !== null && idx === earlier;
            const wrong = pick === idx && idx !== earlier;
            return (
              <button key={idx} type="button" onClick={() => choose(idx)} disabled={pick !== null} className={`min-h-[200px] rounded-[24px] p-7 text-left transition-colors duration-150 ${right ? 'bg-tc-sun text-ink' : wrong ? 'bg-tc-tomato text-ink' : 'bg-white/10 hover:bg-white/20'}`}>
                  <p className="font-tight text-3xl font-extrabold leading-tight tracking-[-0.04em]">{e.title}</p>
                  <p className="mt-2 opacity-80">{e.body}</p>
                  {pick !== null && <p className="mt-4 font-anton text-4xl">{e.year}</p>}
                </button>);

          })}
          </div>
          {pick !== null && <button type="button" onClick={() => {setPick(null);setRound((r) => r + 1);}} className="mt-6 h-12 rounded-full bg-white px-6 font-tight font-bold text-crier">Next pair</button>}
        </>
      }
    </section>);

}