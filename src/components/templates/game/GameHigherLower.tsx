import React, { useState } from 'react';
import { ArrowDownIcon, ArrowUpIcon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';

const num = (y: string) => {
  const n = parseInt(y.replace(/[^\d]/g, ''), 10);
  return /BC/i.test(y) ? -n : n;
};

/** Was the next event earlier or later? Higher / lower with years. */
export function GameHigherLower({ story }: TemplateProps) {
  const t = story.timeline;
  const [i, setI] = useState(0);
  const [score, setScore] = useState(0);
  const [msg, setMsg] = useState('');
  const done = i >= t.length - 1;
  const guess = (later: boolean) => {
    const ok = later === num(t[i + 1].year) >= num(t[i].year);
    if (ok) setScore((s) => s + 1);
    setMsg(ok ? 'Right!' : `Nope: ${t[i + 1].year}.`);
    setI((x) => x + 1);
  };
  if (t.length < 2) return null;
  return (
    <section className="w-full bg-ink px-6 py-16 text-bone md:px-14 md:py-20">
      <p className="font-mono text-xs text-criersoft">Earlier or later? · {score}</p>
      {done ?
      <div className="mt-6"><p className="font-anton text-6xl">{score}/{t.length - 1}</p><button type="button" onClick={() => {setI(0);setScore(0);setMsg('');}} className="mt-4 h-12 rounded-full bg-crier px-6 font-tight font-bold text-white">Again</button></div> :

      <div className="mt-6 grid gap-4 md:grid-cols-2">
          <div className="rounded-[24px] bg-crier p-6"><p className="font-anton text-5xl text-tc-sun">{t[i].year}</p><p className="mt-2 font-tight text-xl font-bold">{t[i].title}</p></div>
          <div className="rounded-[24px] bg-char p-6">
            <p className="font-anton text-5xl text-bone/25">????</p>
            <p className="mt-2 font-tight text-xl font-bold">{t[i + 1].title}</p>
            <div className="mt-5 flex gap-2">
              <button type="button" onClick={() => guess(false)} className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-5 font-tight font-bold text-crier"><ArrowDownIcon className="h-4 w-4" />Earlier</button>
              <button type="button" onClick={() => guess(true)} className="inline-flex h-11 items-center gap-2 rounded-full bg-tc-sun px-5 font-tight font-bold text-ink"><ArrowUpIcon className="h-4 w-4" />Later</button>
            </div>
          </div>
        </div>
      }
      <p className="mt-4 h-6 text-criersoft" aria-live="polite">{msg}</p>
    </section>);

}