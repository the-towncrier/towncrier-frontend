import React, { useMemo, useState } from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** "What does this word mean?" Pick from three meanings. */
export function GlossaryQuiz({ story }: TemplateProps) {
  const terms = story.terms;
  const [i, setI] = useState(0);
  const [pick, setPick] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const options = useMemo(() => {
    const others = terms.map((_, k) => k).filter((k) => k !== i).slice(0, 2);
    const set = [i, ...others];
    return set.sort((a, b) => (a * 7 + i) % 5 - (b * 7 + i) % 5);
  }, [i, terms]);
  const done = i >= terms.length;
  return (
    <section className="w-full bg-crier px-6 py-16 text-white md:px-14 md:py-20">
      <p className="font-mono text-xs text-criersoft">Word quiz · {score}/{terms.length}</p>
      {done ?
      <div className="mt-6"><p className="font-anton text-7xl">{score}/{terms.length}</p><button type="button" onClick={() => {setI(0);setScore(0);setPick(null);}} className="mt-4 h-12 rounded-full bg-white px-6 font-tight font-bold text-crier">Again</button></div> :

      <>
          <p className="mt-4 font-anton text-6xl uppercase md:text-7xl">{terms[i].term}</p>
          <ul className="mt-8 space-y-3">
            {options.map((k) => {
            const right = pick !== null && k === i;
            const wrong = pick === k && k !== i;
            return (
              <li key={k}><button type="button" disabled={pick !== null} onClick={() => {setPick(k);if (k === i) setScore((s) => s + 1);}} className={`w-full rounded-[18px] p-5 text-left text-lg transition-colors duration-150 ${right ? 'bg-tc-sun text-ink' : wrong ? 'bg-tc-tomato text-ink' : 'bg-white/10 hover:bg-white/20'}`}>{terms[k].meaning}</button></li>);

          })}
          </ul>
          {pick !== null && <button type="button" onClick={() => {setPick(null);setI((v) => v + 1);}} className="mt-6 h-12 rounded-full bg-white px-6 font-tight font-bold text-crier">Next word</button>}
        </>
      }
    </section>);

}