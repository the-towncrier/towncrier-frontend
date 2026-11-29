import React, { useState } from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { PersonAvatar } from '../kit/PersonAvatar';

/** Clues revealed one by one: role, then their words. Guess who before the end. */
export function GameWhoAmI({ story }: TemplateProps) {
  const [p, setP] = useState(0);
  const [clues, setClues] = useState(1);
  const [answer, setAnswer] = useState<string | null>(null);
  const person = story.people[p % story.people.length];
  const list = [`I was ${person.role.toLowerCase()}.`, `I lived around ${story.period}.`, `I once said: “${person.line}”`];
  return (
    <section className="w-full bg-ink px-6 py-16 text-bone md:px-14 md:py-20">
      <h2 className="font-anton text-6xl uppercase">Who am I?</h2>
      <ol className="mt-6 space-y-2">{list.slice(0, clues).map((c, i) => <li key={i} className="rounded-[16px] bg-char p-4 text-lg"><span className="mr-2 font-mono text-xs text-tc-sun">Clue {i + 1}</span>{c}</li>)}</ol>
      {clues < list.length && !answer && <button type="button" onClick={() => setClues((c) => c + 1)} className="mt-3 font-tight font-bold text-criersoft underline">Another clue</button>}
      <ul className="mt-6 flex flex-wrap gap-2">
        {story.people.map((x) =>
        <li key={x.name}><button type="button" disabled={!!answer} onClick={() => setAnswer(x.name)} className={`flex items-center gap-2 rounded-full py-1.5 pl-1.5 pr-4 font-tight font-bold transition-colors duration-150 ${answer && x.name === person.name ? 'bg-tc-sun text-ink' : answer === x.name ? 'bg-tc-tomato text-ink' : 'bg-crier text-white hover:bg-crierdeep'}`}><PersonAvatar person={x} className="h-8 w-8 text-[10px]" tone="bg-white text-crier" />{x.name}</button></li>
        )}
      </ul>
      {answer && <div className="mt-5 flex items-center gap-4"><p className="font-tight text-xl font-bold">{answer === person.name ? `Yes! In ${clues} clue${clues > 1 ? 's' : ''}.` : `It was ${person.name}.`}</p><button type="button" onClick={() => {setAnswer(null);setClues(1);setP((v) => v + 1);}} className="h-11 rounded-full bg-white px-5 font-tight font-bold text-crier">Next</button></div>}
    </section>);

}