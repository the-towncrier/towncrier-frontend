import React from 'react';
import { PlaneIcon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';

const code = (s: string) => s.replace(/[^A-Za-z]/g, '').slice(0, 3).toUpperCase();

/** Each leg of the journey as a boarding pass. */
export function MapBoardingPass({ story }: TemplateProps) {
  const legs = story.places.slice(1).map((to, i) => ({ from: story.places[i], to }));
  return (
    <section className="w-full bg-crierlight px-6 py-16 md:px-14 md:py-20">
      <h2 className="font-tight text-4xl font-extrabold tracking-[-0.05em] text-crier md:text-5xl">Your itinerary</h2>
      <ul className="mt-8 space-y-4">
        {legs.map(({ from, to }, i) =>
        <li key={from.name + to.name} className="flex overflow-hidden rounded-[20px] bg-white shadow-[0_8px_24px_rgba(31,60,136,0.1)]">
            <div className="flex flex-1 items-center justify-between gap-4 p-5 md:p-6">
              <div><p className="font-anton text-4xl text-ink md:text-5xl">{code(from.name)}</p><p className="text-sm text-stone">{from.name}</p></div>
              <PlaneIcon className="h-6 w-6 shrink-0 text-crier" />
              <div className="text-right"><p className="font-anton text-4xl text-ink md:text-5xl">{code(to.name)}</p><p className="text-sm text-stone">{to.name}</p></div>
            </div>
            <div className="hidden w-[200px] flex-col justify-center border-l-2 border-dashed border-hair bg-crier p-5 text-white md:flex">
              <p className="font-mono text-[10px] text-criersoft">LEG {i + 1}</p>
              <p className="text-sm">{to.note}</p>
            </div>
          </li>
        )}
      </ul>
      <p className="mt-4 font-mono text-[11px] text-stone">{story.routeNote}</p>
    </section>);

}