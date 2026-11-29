import React, { useState } from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Events placed around a dial; tap one to read it in the centre. */
export function TimelineClock({ story }: TemplateProps) {
  const [i, setI] = useState(0);
  const n = story.timeline.length;
  const e = story.timeline[i];
  return (
    <section className="w-full bg-ink px-6 py-16 md:py-20">
      <div className="relative mx-auto aspect-square w-full max-w-[520px] rounded-full border-2 border-line">
        {story.timeline.map((x, k) => {
          const a = k / n * Math.PI * 2 - Math.PI / 2;
          return (
            <button key={x.year + x.title} type="button" onClick={() => setI(k)} aria-pressed={k === i} className={`absolute flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full font-mono text-[11px] transition-colors duration-150 ${k === i ? 'bg-tc-sun text-ink' : 'bg-crier text-white hover:bg-crierdeep'}`} style={{ left: `${50 + Math.cos(a) * 46}%`, top: `${50 + Math.sin(a) * 46}%` }}>{x.year}</button>);

        })}
        <div className="absolute inset-[22%] flex flex-col items-center justify-center text-center" aria-live="polite">
          <p className="font-anton text-4xl text-tc-sun md:text-5xl">{e.year}</p>
          <p className="mt-2 font-tight text-lg font-bold text-white">{e.title}</p>
          <p className="mt-1 text-sm text-bone/70">{e.body}</p>
        </div>
      </div>
    </section>);

}