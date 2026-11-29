import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { PersonAvatar } from '../kit/PersonAvatar';

/** A dossier page per person, paper-clipped photo and typed notes. */
export function PeopleDossier({ story }: TemplateProps) {
  return (
    <section className="w-full bg-ink px-6 py-16 md:px-14 md:py-20">
      <ul className="grid gap-5 md:grid-cols-2">
        {story.people.map((p, i) =>
        <li key={p.name} className="relative grid grid-cols-[110px_1fr] gap-5 bg-white p-6 font-mono text-ink">
            <div className="relative">
              <span className="absolute -top-3 left-4 z-10 h-8 w-3 rounded-full border-2 border-stone" aria-hidden />
              <PersonAvatar person={p} className="h-[130px] w-full rotate-[-3deg] !rounded-none border-4 border-white text-3xl" />
            </div>
            <dl className="space-y-2 text-xs">
              <div><dt className="text-ink/50">FILE</dt><dd>#{String(i + 1).padStart(3, '0')}</dd></div>
              <div><dt className="text-ink/50">NAME</dt><dd className="font-tight text-lg font-bold">{p.name}</dd></div>
              <div><dt className="text-ink/50">ROLE</dt><dd>{p.role}</dd></div>
              <div><dt className="text-ink/50">NOTES</dt><dd className="text-sm">{p.line}</dd></div>
            </dl>
          </li>
        )}
      </ul>
    </section>);

}