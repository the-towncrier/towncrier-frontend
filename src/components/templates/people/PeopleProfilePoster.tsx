import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { PersonAvatar } from '../kit/PersonAvatar';

/** The central figure as a full profile poster, supporting cast in a strip. */
export function PeopleProfilePoster({ story }: TemplateProps) {
  const [lead, ...rest] = story.people;
  return (
    <section className="grid w-full md:grid-cols-[1.2fr_1fr]">
      <div className="relative min-h-[460px] bg-crier text-white">
        {lead.image && <img src={lead.image} alt={lead.name} className="absolute inset-0 h-full w-full object-cover" />}
        <div className="absolute inset-0 bg-crierdeep/50" />
        <div className="relative flex h-full flex-col justify-end p-8 md:p-12">
          {!lead.image && <PersonAvatar person={lead} className="mb-6 h-32 w-32 text-5xl" tone="bg-white text-crier" />}
          <p className="font-mono text-xs text-criersoft">Profile · {lead.role}</p>
          <p className="mt-2 font-anton text-6xl uppercase leading-[0.9] md:text-8xl">{lead.name}</p>
          <p className="mt-4 max-w-md font-serif text-2xl italic">{lead.line}</p>
        </div>
      </div>
      <ul className="divide-y divide-hair bg-white px-6 py-8 text-ink md:px-10">
        <li className="pb-4 font-mono text-xs text-stone">Also in the story</li>
        {rest.map((p) =>
        <li key={p.name} className="flex items-center gap-4 py-4">
            <PersonAvatar person={p} className="h-12 w-12 text-base" />
            <div><p className="font-tight text-lg font-bold">{p.name}</p><p className="text-sm text-stone">{p.role}</p></div>
          </li>
        )}
      </ul>
    </section>);

}