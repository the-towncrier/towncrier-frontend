import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { PersonAvatar } from '../kit/PersonAvatar';

/** Summary plus a row of the people you're about to meet. */
export function IntroCastPreview({ story }: TemplateProps) {
  return (
    <section className="w-full bg-crierlight px-6 py-16 md:px-14 md:py-20">
      <p className="max-w-3xl text-xl leading-relaxed text-ink">{story.summary}</p>
      <p className="mt-10 font-mono text-xs text-crier">You’ll meet</p>
      <ul className="mt-4 flex flex-wrap gap-4">
        {story.people.map((p) =>
        <li key={p.name} className="flex items-center gap-3 rounded-full bg-white py-2 pl-2 pr-5">
            <PersonAvatar person={p} className="h-11 w-11 text-sm" />
            <span><span className="block font-tight font-bold text-ink">{p.name}</span><span className="text-xs text-stone">{p.role}</span></span>
          </li>
        )}
      </ul>
    </section>);

}