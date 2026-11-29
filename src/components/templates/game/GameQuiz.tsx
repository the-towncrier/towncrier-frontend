import React, { useState } from 'react';
import { CheckIcon, RotateCcwIcon, XIcon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';
import { Gangan } from '../../mascot/Gangan';

/** Classic multiple choice with a running score and Gangan's verdict. */
export function GameQuiz({ story }: TemplateProps) {
  const [i, setI] = useState(0);
  const [pick, setPick] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const done = i >= story.quiz.length;
  const q = story.quiz[Math.min(i, story.quiz.length - 1)];

  const choose = (k: number) => {
    if (pick !== null) return;
    setPick(k);
    if (k === q.answer) setScore((s) => s + 1);
  };
  const next = () => {
    setPick(null);
    setI((v) => v + 1);
  };
  const reset = () => {
    setI(0);
    setPick(null);
    setScore(0);
  };

  return (
    <section className="w-full bg-crier px-6 py-16 text-white md:px-14 md:py-20">
      <div className="flex items-center justify-between">
        <p className="font-mono text-xs text-criersoft">Quiz · {done ? 'Finished' : `Question ${i + 1} of ${story.quiz.length}`}</p>
        <p className="font-anton text-3xl">{score}<span className="text-criersoft">/{story.quiz.length}</span></p>
      </div>
      {done ?
      <div className="mt-10 flex flex-col items-center text-center">
          <Gangan mood={score === story.quiz.length ? 'excited' : 'happy'} size={180} trackCursor={false} label="" />
          <p className="mt-6 font-anton text-6xl uppercase md:text-8xl">{score === story.quiz.length ? 'Town crier status.' : 'Not bad at all.'}</p>
          <button type="button" onClick={reset} className="mt-8 inline-flex h-14 items-center gap-2 rounded-full bg-white px-7 font-tight font-bold text-crier"><RotateCcwIcon className="h-5 w-5" /> Play again</button>
        </div> :

      <>
          <h2 className="mt-8 max-w-4xl font-tight text-3xl font-extrabold leading-tight tracking-[-0.04em] md:text-5xl">{q.q}</h2>
          <div className="mt-10 grid gap-3 md:grid-cols-2">
            {q.options.map((o, k) => {
            const right = pick !== null && k === q.answer;
            const wrong = pick === k && k !== q.answer;
            return (
              <button key={o} type="button" onClick={() => choose(k)} disabled={pick !== null} className={`flex h-[76px] items-center justify-between rounded-[20px] px-6 text-left font-tight text-xl font-bold transition-[background-color,transform] duration-150 active:scale-[0.98] ${right ? 'bg-tc-sun text-ink' : wrong ? 'bg-tc-tomato text-ink' : 'bg-white/10 hover:bg-white/20'}`}>
                  {o}
                  {right && <CheckIcon className="h-6 w-6" />}
                  {wrong && <XIcon className="h-6 w-6" />}
                </button>);

          })}
          </div>
          {pick !== null &&
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <p className="text-lg text-white/85">{q.why}</p>
              <button type="button" onClick={next} className="h-12 rounded-full bg-white px-6 font-tight font-bold text-crier">{i === story.quiz.length - 1 ? 'See score' : 'Next question'}</button>
            </div>
        }
        </>
      }
    </section>);

}