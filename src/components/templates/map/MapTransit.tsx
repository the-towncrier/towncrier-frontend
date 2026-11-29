import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** A transit-diagram: straight line, interchange rings, stop names angled. */
export function MapTransit({ story }: TemplateProps) {
  return (
    <section className="w-full overflow-x-auto bg-paperwhite px-6 py-20 md:px-14">
      <div className="relative min-w-[720px] pb-28 pt-4">
        <span className="absolute left-4 right-4 top-[26px] h-2 rounded-full bg-crier" aria-hidden />
        <ol className="relative flex justify-between">
          {story.places.map((p, i) =>
          <li key={p.name} className="relative flex w-8 flex-col items-center">
              <span className={`h-7 w-7 rounded-full border-[5px] border-crier ${i === 0 || i === story.places.length - 1 ? 'bg-tc-sun' : 'bg-white'}`} />
              <span className="absolute left-3 top-10 origin-left rotate-[35deg] whitespace-nowrap font-tight text-sm font-bold text-ink">{p.name}</span>
            </li>
          )}
        </ol>
      </div>
      <p className="font-mono text-[11px] text-stone">The {story.short} line · {story.routeNote}</p>
    </section>);

}