import React, { useState } from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** "Did you know this?" Readers vote on each fact; results appear after. */
export function FactsPoll({ story }: TemplateProps) {
  const [votes, setVotes] = useState<Record<number, boolean>>({});
  const known = Object.values(votes).filter(Boolean).length;
  const answered = Object.keys(votes).length;
  return (
    <section className="w-full bg-ink px-6 py-16 text-bone md:px-14 md:py-20">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 className="font-tight text-4xl font-extrabold tracking-[-0.05em] md:text-5xl">Did you know?</h2>
        {answered > 0 && <p className="font-mono text-xs text-criersoft">You knew {known} of {answered}</p>}
      </div>
      <ul className="mt-8 divide-y divide-line border-y border-line">
        {story.facts.map((f, i) =>
        <li key={f.hook} className="grid items-center gap-4 py-5 md:grid-cols-[1fr_auto]">
            <div>
              <p className="font-tight text-xl font-bold">{f.hook}</p>
              {i in votes && <p className="mt-1 text-bone/65">{f.reveal}</p>}
            </div>
            <div className="flex gap-2">
              {[true, false].map((v) =>
            <button key={String(v)} type="button" onClick={() => setVotes((o) => ({ ...o, [i]: v }))} aria-pressed={votes[i] === v} className={`h-11 rounded-full px-5 font-tight text-sm font-bold transition-colors duration-150 ${votes[i] === v ? 'bg-crier text-white' : 'bg-char hover:bg-line'}`}>{v ? 'Knew it' : 'No idea'}</button>
            )}
            </div>
          </li>
        )}
      </ul>
    </section>);

}