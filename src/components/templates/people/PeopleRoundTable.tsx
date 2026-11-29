import React, { useState } from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { PersonAvatar } from '../kit/PersonAvatar';

/** Everyone seated around a table; the speaker's line appears in the middle. */
export function PeopleRoundTable({ story }: TemplateProps) {
  const [i, setI] = useState(0);
  const n = story.people.length;
  const p = story.people[i];
  return (
    <section className="w-full bg-crierlight px-6 py-16 md:py-20">
      <div className="relative mx-auto aspect-square w-full max-w-[520px]">
        <div className="absolute inset-[18%] flex flex-col items-center justify-center rounded-full bg-crier p-6 text-center text-white" aria-live="polite">
          <p className="font-serif text-xl italic leading-snug">“{p.line}”</p>
          <p className="mt-2 font-mono text-[11px] text-criersoft">{p.name}</p>
        </div>
        {story.people.map((x, k) => {
          const a = k / n * Math.PI * 2 - Math.PI / 2;
          return (
            <button key={x.name} type="button" onClick={() => setI(k)} aria-pressed={k === i} aria-label={x.name} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${50 + Math.cos(a) * 44}%`, top: `${50 + Math.sin(a) * 44}%` }}>
              <PersonAvatar person={x} className={`h-16 w-16 text-base transition-[box-shadow] duration-150 ${k === i ? 'ring-4 ring-tc-sun' : 'ring-2 ring-white'}`} />
            </button>);

        })}
      </div>
      <p className="mt-4 text-center font-mono text-xs text-stone">Tap a seat · imagined conversation, real people</p>
    </section>);

}