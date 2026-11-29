import React, { useState } from 'react';
import { ArrowLeftIcon, ArrowRightIcon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';
import { RouteMap } from '../kit/RouteMap';

/** Step from stop to stop with prev / next; the map follows. */
export function MapStepper({ story }: TemplateProps) {
  const [i, setI] = useState(0);
  const n = story.places.length;
  const p = story.places[i];
  return (
    <section className="grid w-full gap-6 bg-white px-6 py-16 text-ink md:grid-cols-12 md:px-14 md:py-20">
      <div className="rounded-[24px] bg-crierlight p-4 md:col-span-7"><RouteMap places={story.places} active={i} onPick={setI} className="h-[380px]" /></div>
      <div className="flex flex-col md:col-span-5">
        <p className="font-mono text-xs text-crier">Stop {i + 1} of {n}</p>
        <p className="mt-2 font-anton text-6xl uppercase leading-none">{p.name}</p>
        <p className="mt-4 text-lg text-stone">{p.note}</p>
        <div className="mt-auto flex gap-3 pt-8">
          <button type="button" onClick={() => setI(Math.max(0, i - 1))} disabled={i === 0} aria-label="Previous stop" className="flex h-12 w-12 items-center justify-center rounded-full border border-hair disabled:opacity-30"><ArrowLeftIcon className="h-5 w-5" /></button>
          <button type="button" onClick={() => setI(Math.min(n - 1, i + 1))} disabled={i === n - 1} className="flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-crier font-tight font-bold text-white disabled:opacity-40">Next stop <ArrowRightIcon className="h-5 w-5" /></button>
        </div>
      </div>
    </section>);

}