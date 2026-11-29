import React, { useState } from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { RouteMap } from '../kit/RouteMap';

/** Find each named stop on an unlabelled map. */
export function GameMapPin({ story }: TemplateProps) {
  const [target, setTarget] = useState(0);
  const [found, setFound] = useState<number[]>([]);
  const [miss, setMiss] = useState<string | null>(null);
  const done = found.length === story.places.length;
  const pick = (i: number) => {
    if (done) return;
    if (i === target) {
      const nextFound = [...found, i];
      setFound(nextFound);
      setMiss(null);
      const next = story.places.findIndex((_, k) => !nextFound.includes(k));
      if (next >= 0) setTarget(next);
    } else {
      setMiss(story.places[i].name);
    }
  };
  return (
    <section className="grid w-full gap-8 bg-ink px-6 py-16 text-bone md:grid-cols-12 md:px-14 md:py-20">
      <div className="md:col-span-4">
        <p className="font-mono text-xs text-criersoft">Map game</p>
        <h2 className="mt-2 font-anton text-5xl uppercase leading-[0.9] md:text-7xl">{done ? 'Route complete!' : <>Find<br /><span className="text-criersoft">{story.places[target].name}</span></>}</h2>
        <p className="mt-4 text-bone/60">{done ? 'You found every place in the story.' : story.places[target].note}</p>
        {miss && !done && <p className="mt-4 rounded-full bg-tc-tomato px-4 py-2 font-tight text-sm font-bold text-ink">That’s {miss}. Try again.</p>}
        <p className="mt-6 font-mono text-xs text-bone/50">{found.length}/{story.places.length} found</p>
        {done && <button type="button" onClick={() => {setFound([]);setTarget(0);}} className="mt-4 h-12 rounded-full bg-bone px-6 font-tight font-bold text-ink">Play again</button>}
      </div>
      <div className="rounded-[28px] bg-char p-4 md:col-span-8">
        <RouteMap places={story.places} line="#2c3342" dot="#9db4f0" grid="#2c3342" label="#9db4f0" showLabels={false} onPick={pick} className="h-[380px] md:h-[440px]" />
        <div className="mt-2 flex flex-wrap gap-2">
          {found.map((k) => <span key={k} className="rounded-full bg-crier px-3 py-1 font-mono text-xs text-white">{story.places[k].name}</span>)}
        </div>
      </div>
    </section>);

}