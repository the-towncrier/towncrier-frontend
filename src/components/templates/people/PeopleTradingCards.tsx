import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { PersonAvatar } from '../kit/PersonAvatar';

/** Collectable trading cards, one per person. */
export function PeopleTradingCards({ story }: TemplateProps) {
  return (
    <section className="w-full bg-ink px-6 py-16 md:px-14 md:py-20">
      <h2 className="font-anton text-5xl uppercase text-white md:text-7xl">Collect the cast</h2>
      <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-[repeat(auto-fit,minmax(220px,1fr))]">
        {story.people.map((p, i) =>
        <li key={p.name} className="flex flex-col rounded-[20px] bg-criersoft p-2">
            <div className="flex flex-1 flex-col rounded-[14px] bg-crier p-5 text-white">
              <div className="flex justify-between font-mono text-[11px] text-criersoft"><span>#{String(i + 1).padStart(3, '0')}</span><span>{story.year}</span></div>
              <div className="my-6 flex justify-center"><PersonAvatar person={p} className="h-28 w-28 border-4 border-white text-4xl" tone="bg-white text-crier" /></div>
              <p className="font-anton text-2xl uppercase leading-tight">{p.name}</p>
              <p className="text-sm text-criersoft">{p.role}</p>
              <p className="mt-auto border-t border-white/25 pt-3 text-sm text-white/85">{p.line}</p>
            </div>
          </li>
        )}
      </ul>
    </section>);

}