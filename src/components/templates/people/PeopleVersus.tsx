import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { PersonAvatar } from '../kit/PersonAvatar';

/** Two central figures face to face. Rivals, partners, opposites. */
export function PeopleVersus({ story }: TemplateProps) {
  const [a, b] = story.people;
  if (!b) return null;
  return (
    <section className="relative grid w-full md:grid-cols-2">
      {[{ p: a, cls: 'bg-crier text-white', tone: 'bg-white text-crier' }, { p: b, cls: 'bg-crierlight text-ink', tone: 'bg-crier text-white' }].map(({ p, cls, tone }) =>
      <div key={p.name} className={`flex flex-col items-center px-6 py-14 text-center ${cls}`}>
          <PersonAvatar person={p} className="h-40 w-40 text-5xl" tone={tone} />
          <p className="mt-6 font-anton text-5xl uppercase leading-none">{p.name}</p>
          <p className="mt-1 text-sm opacity-80">{p.role}</p>
          <p className="mt-4 max-w-xs font-serif text-xl italic">{p.line}</p>
        </div>
      )}
      <span className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-4 border-white bg-ink font-anton text-3xl text-white">&amp;</span>
    </section>);

}