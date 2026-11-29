import React, { useState } from 'react';
import { CheckIcon, XIcon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';

/** One claim at a time; tap true or false. Big buttons, fast rhythm. */
export function GameTrueFalseRapid({ story }: TemplateProps) {
  const [i, setI] = useState(0);
  const [score, setScore] = useState(0);
  const [last, setLast] = useState<boolean | null>(null);
  const done = i >= story.claims.length;
  const c = story.claims[Math.min(i, story.claims.length - 1)];
  const answer = (v: boolean) => {
    const ok = v === c.real;
    setLast(ok);
    if (ok) setScore((s) => s + 1);
    setI((x) => x + 1);
  };
  return (
    <section className="w-full bg-crier px-6 py-16 text-white md:px-14 md:py-20">
      <p className="font-mono text-xs text-criersoft">True or false · {score}/{story.claims.length}</p>
      {done ?
      <div className="mt-6"><p className="font-anton text-7xl">{score}/{story.claims.length}</p><button type="button" onClick={() => {setI(0);setScore(0);setLast(null);}} className="mt-4 h-12 rounded-full bg-white px-6 font-tight font-bold text-crier">Again</button></div> :

      <>
          <p className="mt-6 min-h-[120px] max-w-4xl font-tight text-3xl font-bold leading-tight md:text-4xl">{c.text}</p>
          <div className="mt-8 grid max-w-xl grid-cols-2 gap-3">
            <button type="button" onClick={() => answer(true)} className="flex h-20 items-center justify-center gap-2 rounded-[20px] bg-white font-anton text-3xl uppercase text-crier transition-transform duration-100 active:scale-95"><CheckIcon className="h-7 w-7" />True</button>
            <button type="button" onClick={() => answer(false)} className="flex h-20 items-center justify-center gap-2 rounded-[20px] bg-tc-sun font-anton text-3xl uppercase text-ink transition-transform duration-100 active:scale-95"><XIcon className="h-7 w-7" />False</button>
          </div>
        </>
      }
      <p className="mt-4 h-6 text-sm text-criersoft" aria-live="polite">{last === null ? '' : last ? 'Correct!' : `Not quite. ${story.claims[i - 1]?.why ?? ''}`}</p>
    </section>);

}