import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { PersonAvatar } from '../kit/PersonAvatar';

/** Overlapping avatars up top, a tidy list beneath. Compact. */
export function PeopleAvatarStack({ story }: TemplateProps) {
  return (
    <section className="w-full bg-crierlight px-6 py-16 md:px-14 md:py-20">
      <div className="flex items-center gap-5">
        <div className="flex -space-x-4">{story.people.map((p) => <PersonAvatar key={p.name} person={p} className="h-16 w-16 border-4 border-crierlight text-base" />)}</div>
        <p className="font-tight text-2xl font-bold text-ink">{story.people.length} people shaped this story</p>
      </div>
      <ul className="mt-8 grid gap-x-10 md:grid-cols-2">
        {story.people.map((p) =>
        <li key={p.name} className="border-b border-criersoft/60 py-4">
            <p className="font-tight text-lg font-bold text-ink">{p.name} <span className="font-normal text-stone">· {p.role}</span></p>
            <p className="text-sm text-ink/75">{p.line}</p>
          </li>
        )}
      </ul>
    </section>);

}