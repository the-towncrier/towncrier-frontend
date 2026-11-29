import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { portraitOr } from '../../../utils/placeholderImage';

/** Square portraits in a clean grid; the lead sits on brand blue. Placeholder when no likeness exists. */
export function PeopleMonograms({ story }: TemplateProps) {
  return (
    <section className="w-full bg-white px-6 py-16 text-ink md:px-14 md:py-20">
      <h2 className="font-tight text-4xl font-extrabold tracking-[-0.05em] md:text-5xl">Who’s who</h2>
      <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {story.people.map((p, i) =>
        <li key={p.name}>
            <div className={`aspect-square overflow-hidden rounded-[28px] p-3 ${i === 0 ? 'bg-crier' : 'bg-canvas'}`}>
              <img src={portraitOr(p.image)} alt={p.name} className="h-full w-full rounded-[20px] object-cover" />
            </div>
            <p className="mt-4 font-tight text-xl font-bold tracking-tight">{p.name}</p>
            <p className="text-sm text-stone">{p.role}</p>
            <p className="mt-2 text-sm leading-relaxed">{p.line}</p>
          </li>
        )}
      </ul>
    </section>);

}