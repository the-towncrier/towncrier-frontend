import React from 'react';
import { CheckIcon, XIcon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';

/** Real vs not: claims stamped and explained. */
export function FactsMythBuster({ story }: TemplateProps) {
  return (
    <section className="w-full bg-paperwhite px-6 py-16 text-ink md:px-14 md:py-20">
      <h2 className="font-anton text-6xl uppercase leading-none md:text-8xl">Real <span className="text-crier">or</span> not?</h2>
      <ul className="mt-10 divide-y divide-hair border-y border-hair">
        {story.claims.map((c) =>
        <li key={c.text} className="grid items-center gap-4 py-5 md:grid-cols-12">
            <p className="font-tight text-xl font-bold tracking-tight md:col-span-6">{c.text}</p>
            <span className={`inline-flex w-fit items-center gap-2 rounded-full px-4 py-1.5 font-mono text-xs font-semibold md:col-span-2 ${c.real ? 'bg-crier text-white' : 'bg-tc-tomato text-ink'}`}>
              {c.real ? <CheckIcon className="h-4 w-4" /> : <XIcon className="h-4 w-4" />} {c.real ? 'REAL' : 'NOT TRUE'}
            </span>
            <p className="text-stone md:col-span-4">{c.why}</p>
          </li>
        )}
      </ul>
    </section>);

}