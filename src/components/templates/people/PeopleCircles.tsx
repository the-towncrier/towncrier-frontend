import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { PersonAvatar } from '../kit/PersonAvatar';

/** Big round portraits in a row, names underneath. Simple default. */
export function PeopleCircles({ story }: TemplateProps) {
  return (
    <section className="w-full bg-white px-6 py-16 text-ink md:px-14 md:py-20">
      <h2 className="font-tight text-4xl font-extrabold tracking-[-0.05em]">The people</h2>
      <ul className="mt-10 grid grid-cols-2 gap-8 md:grid-cols-[repeat(auto-fit,minmax(170px,1fr))]">
        {story.people.map((p) =>
        <li key={p.name} className="text-center">
            <PersonAvatar person={p} className="mx-auto h-36 w-36 text-4xl" />
            <p className="mt-4 font-tight text-lg font-bold">{p.name}</p>
            <p className="text-sm text-stone">{p.role}</p>
          </li>
        )}
      </ul>
    </section>);

}