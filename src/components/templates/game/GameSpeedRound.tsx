import React, { useEffect, useState } from 'react';
import { TimerIcon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';

const SECONDS = 20;

/** Answer as many quiz questions as you can before time runs out. */
export function GameSpeedRound({ story }: TemplateProps) {
  const [state, setState] = useState<'ready' | 'play' | 'done'>('ready');
  const [left, setLeft] = useState(SECONDS);
  const [i, setI] = useState(0);
  const [score, setScore] = useState(0);
  useEffect(() => {
    if (state !== 'play') return;
    if (left <= 0) {setState('done');return;}
    const id = window.setTimeout(() => setLeft((v) => v - 1), 1000);
    return () => window.clearTimeout(id);
  }, [state, left]);
  const q = story.quiz[i % story.quiz.length];
  const answer = (k: number) => {
    if (k === q.answer) setScore((s) => s + 1);
    if (i + 1 >= story.quiz.length) setState('done');else
    setI((v) => v + 1);
  };
  const start = () => {setScore(0);setI(0);setLeft(SECONDS);setState('play');};
  return (
    <section className="w-full bg-crierlight px-6 py-16 text-ink md:px-14 md:py-20">
      <div className="flex items-center justify-between">
        <p className="font-anton text-4xl uppercase">Speed round</p>
        <p className={`inline-flex items-center gap-2 font-mono text-2xl ${left <= 5 && state === 'play' ? 'text-[#c8331a]' : ''}`}><TimerIcon className="h-6 w-6" />{left}s</p>
      </div>
      <div className="mt-2 h-2 rounded-full bg-ink/15"><div className="h-full rounded-full bg-crier transition-[width] duration-1000 ease-linear" style={{ width: `${left / SECONDS * 100}%` }} /></div>
      {state === 'ready' && <button type="button" onClick={start} className="mt-10 h-16 rounded-full bg-crier px-10 font-anton text-3xl uppercase text-white">Go!</button>}
      {state === 'play' &&
      <>
          <p className="mt-8 max-w-3xl font-tight text-3xl font-extrabold leading-tight tracking-[-0.04em]">{q.q}</p>
          <div className="mt-6 grid gap-3 md:grid-cols-2">
            {q.options.map((o, k) => <button key={o} type="button" onClick={() => answer(k)} className="h-16 rounded-[18px] bg-white px-5 text-left font-tight text-lg font-bold transition-[background-color,transform] duration-100 hover:bg-crierlight active:scale-[0.98]">{o}</button>)}
          </div>
        </>
      }
      {state === 'done' &&
      <div className="mt-10"><p className="font-anton text-7xl">{score} correct</p><button type="button" onClick={start} className="mt-4 h-12 rounded-full bg-crier px-6 font-tight font-bold text-white">Beat it</button></div>
      }
    </section>);

}