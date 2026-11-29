import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { TemplateProps } from '../../../types/aiStory';
import { EASE_OUT } from '../../../utils/motion';

/** One claim at a time: real or not? */
export function GameRealOrNot({ story }: TemplateProps) {
  const [i, setI] = useState(0);
  const [answer, setAnswer] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);
  const done = i >= story.claims.length;
  const c = story.claims[Math.min(i, story.claims.length - 1)];
  const correct = answer !== null && answer === c.real;

  const guess = (v: boolean) => {
    if (answer !== null) return;
    setAnswer(v);
    if (v === c.real) setScore((s) => s + 1);
  };

  return (
    <section className="w-full bg-ink px-6 py-16 text-bone md:px-14 md:py-20">
      <div className="flex justify-between font-mono text-xs text-bone/50">
        <span>REAL OR NOT?</span>
        <span>Score {score}/{story.claims.length}</span>
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={done ? 'done' : i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2, ease: EASE_OUT }} className="mt-10 min-h-[260px]">
          {done ?
          <>
              <p className="font-anton text-7xl uppercase text-criersoft md:text-9xl">{score}/{story.claims.length}</p>
              <button type="button" onClick={() => {setI(0);setScore(0);setAnswer(null);}} className="mt-6 h-12 rounded-full bg-bone px-6 font-tight font-bold text-ink">Play again</button>
            </> :

          <>
              <p className="max-w-4xl font-tight text-4xl font-extrabold leading-tight tracking-[-0.04em] md:text-6xl">“{c.text}”</p>
              {answer !== null &&
            <p className={`mt-6 inline-block rounded-full px-4 py-2 font-tight font-bold ${correct ? 'bg-crier text-white' : 'bg-tc-tomato text-ink'}`}>
                  {correct ? 'Correct!' : 'Nope.'} It’s {c.real ? 'real' : 'not true'}. {c.why}
                </p>
            }
            </>
          }
        </motion.div>
      </AnimatePresence>
      {!done &&
      <div className="mt-6 flex gap-3">
          {answer === null ?
        <>
              <button type="button" onClick={() => guess(true)} className="h-16 flex-1 rounded-[20px] bg-crier font-anton text-3xl uppercase text-white md:flex-none md:px-14">Real</button>
              <button type="button" onClick={() => guess(false)} className="h-16 flex-1 rounded-[20px] border-2 border-bone/30 font-anton text-3xl uppercase md:flex-none md:px-14">Not</button>
            </> :

        <button type="button" onClick={() => {setAnswer(null);setI((v) => v + 1);}} className="h-14 rounded-full bg-bone px-7 font-tight font-bold text-ink">Next claim</button>
        }
        </div>
      }
    </section>);

}