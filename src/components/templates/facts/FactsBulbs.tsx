import React, { useState } from 'react';
import { LightbulbIcon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';

/** Switch on each bulb to light up a fact. */
export function FactsBulbs({ story }: TemplateProps) {
  const [on, setOn] = useState<number[]>([]);
  return (
    <section className={`w-full px-6 py-16 transition-colors duration-300 md:px-14 md:py-20 ${on.length === story.facts.length ? 'bg-crier' : 'bg-ink'}`}>
      <ul className="grid gap-4 md:grid-cols-2">
        {story.facts.map((f, i) => {
          const lit = on.includes(i);
          return (
            <li key={f.hook}>
              <button type="button" onClick={() => setOn((o) => lit ? o.filter((x) => x !== i) : [...o, i])} aria-pressed={lit} className={`flex w-full items-start gap-4 rounded-[22px] p-5 text-left transition-colors duration-150 ${lit ? 'bg-white text-ink' : 'bg-char text-bone/40'}`}>
                <LightbulbIcon className={`h-8 w-8 shrink-0 ${lit ? 'text-ink' : ''}`} fill={lit ? 'currentColor' : 'none'} />
                <span><span className="block font-tight text-lg font-bold">{f.hook}</span>{lit && <span className="mt-1 block text-sm">{f.reveal}</span>}</span>
              </button>
            </li>);

        })}
      </ul>
    </section>);

}