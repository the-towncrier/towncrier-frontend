import React, { useState } from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Slide to guess a number, then see how close you got. */
export function GameGuessNumber({ story }: TemplateProps) {
  const g = story.guess;
  const [v, setV] = useState(Math.round((g.min + g.max) / 2));
  const [locked, setLocked] = useState(false);
  const off = Math.abs(v - g.answer) / (g.max - g.min);
  const verdict = off < 0.05 ? 'Bang on.' : off < 0.15 ? 'So close.' : off < 0.35 ? 'In the neighbourhood.' : 'Way off. Good guess though.';
  const pct = (n: number) => (n - g.min) / (g.max - g.min) * 100;
  return (
    <section className="w-full bg-crierlight px-6 py-16 text-ink md:px-14 md:py-20">
      <p className="font-mono text-xs">Guess the number</p>
      <h2 className="mt-2 max-w-3xl font-tight text-3xl font-extrabold leading-tight tracking-[-0.04em] md:text-5xl">{g.question}</h2>
      <p className="mt-10 font-anton text-7xl leading-none md:text-9xl">{v.toLocaleString()}</p>
      <div className="relative mt-8">
        <input type="range" min={g.min} max={g.max} step={500} value={v} disabled={locked} onChange={(e) => setV(Number(e.target.value))} aria-label="Your guess" className="w-full accent-[#1f3c88]" />
        {locked && <span className="absolute -top-8 -translate-x-1/2 rounded-full bg-crier px-3 py-1 font-mono text-xs text-white" style={{ left: `${pct(g.answer)}%` }}>{g.answer.toLocaleString()}</span>}
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-4">
        {locked ?
        <>
            <p className="font-tight text-2xl font-bold">{verdict}</p>
            <button type="button" onClick={() => setLocked(false)} className="h-12 rounded-full border-2 border-ink px-5 font-tight font-bold">Try again</button>
          </> :

        <button type="button" onClick={() => setLocked(true)} className="h-14 rounded-full bg-crier px-7 font-tight font-bold text-white">Lock it in</button>
        }
      </div>
      <p className="mt-6 font-mono text-xs text-ink/60">{g.note}</p>
    </section>);

}