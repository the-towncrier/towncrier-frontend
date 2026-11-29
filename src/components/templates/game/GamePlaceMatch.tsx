import React, { useState } from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { RouteMap } from '../kit/RouteMap';

/** A place is named; tap its dot on the unlabelled map. */
export function GamePlaceMatch({ story }: TemplateProps) {
  const [i, setI] = useState(0);
  const [msg, setMsg] = useState('');
  const [score, setScore] = useState(0);
  const done = i >= story.places.length;
  const pick = (k: number) => {
    if (done) return;
    const ok = k === i;
    if (ok) setScore((s) => s + 1);
    setMsg(ok ? 'Spot on!' : `That was ${story.places[k].name}.`);
    setI((x) => x + 1);
  };
  return (
    <section className="grid w-full gap-8 bg-white px-6 py-16 text-ink md:grid-cols-12 md:px-14 md:py-20">
      <div className="rounded-[24px] bg-crierlight p-4 md:col-span-7"><RouteMap places={story.places} showLabels={false} onPick={pick} className="h-[380px]" /></div>
      <div className="md:col-span-5">
        <p className="font-mono text-xs text-crier">Find it · {score}/{story.places.length}</p>
        {done ?
        <><p className="mt-3 font-anton text-6xl">{score}/{story.places.length}</p><button type="button" onClick={() => {setI(0);setScore(0);setMsg('');}} className="mt-4 h-12 rounded-full bg-crier px-6 font-tight font-bold text-white">Again</button></> :

        <><p className="mt-3 text-stone">Tap the dot for</p><p className="font-anton text-5xl uppercase text-crier">{story.places[i].name}</p></>
        }
        <p className="mt-4 h-6" aria-live="polite">{msg}</p>
      </div>
    </section>);

}