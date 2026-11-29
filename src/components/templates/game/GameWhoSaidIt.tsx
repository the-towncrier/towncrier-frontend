import React, { useState } from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { PersonAvatar } from '../kit/PersonAvatar';

/** A line from the story; pick the person it belongs to. */
export function GameWhoSaidIt({ story }: TemplateProps) {
  const people = story.people;
  const [round, setRound] = useState(0);
  const [pick, setPick] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const done = round >= people.length;
  const target = people[Math.min(round, people.length - 1)];
  const choose = (name: string) => {
    if (pick) return;
    setPick(name);
    if (name === target.name) setScore((s) => s + 1);
  };
  return (
    <section className="w-full bg-crierlight px-6 py-16 text-ink md:px-14 md:py-20">
      <div className="flex justify-between font-mono text-xs text-crier"><span>Who’s this about?</span><span>{score}/{people.length}</span></div>
      {done ?
      <div className="mt-8"><p className="font-anton text-7xl uppercase text-crier">{score}/{people.length}</p><button type="button" onClick={() => {setRound(0);setScore(0);setPick(null);}} className="mt-4 h-12 rounded-full bg-crier px-6 font-tight font-bold text-white">Play again</button></div> :

      <>
          <p className="mt-6 max-w-4xl font-serif text-4xl italic leading-tight md:text-5xl">“{target.line}”</p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-[repeat(auto-fit,minmax(200px,1fr))]">
            {people.map((p) => {
            const right = pick && p.name === target.name;
            const wrong = pick === p.name && p.name !== target.name;
            return (
              <li key={p.name}>
                  <button type="button" onClick={() => choose(p.name)} disabled={!!pick} className={`flex w-full items-center gap-3 rounded-[18px] p-3 text-left transition-colors duration-150 ${right ? 'bg-crier text-white' : wrong ? 'bg-tc-tomato' : 'bg-white hover:bg-criersoft'}`}>
                    <PersonAvatar person={p} className="h-12 w-12 text-base" />
                    <span><span className="block font-tight font-bold">{p.name}</span><span className="text-xs opacity-70">{p.role}</span></span>
                  </button>
                </li>);

          })}
          </ul>
          {pick && <button type="button" onClick={() => {setPick(null);setRound((r) => r + 1);}} className="mt-6 h-12 rounded-full bg-crier px-6 font-tight font-bold text-white">Next</button>}
        </>
      }
    </section>);

}