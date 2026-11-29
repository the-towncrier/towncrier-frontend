import React from 'react';
import { ArrowRightIcon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';

/** Because of this → that. Each effect on its own line. */
export function LegacyCauseEffect({ story }: TemplateProps) {
  return (
    <section className="w-full bg-crierlight px-6 py-16 text-ink md:px-14 md:py-20">
      <p className="font-mono text-xs text-crier">Because of {story.short}…</p>
      <ul className="mt-6 divide-y divide-criersoft border-y border-criersoft">
        {story.legacy.map((l) =>
        <li key={l.title} className="grid items-center gap-3 py-6 md:grid-cols-[1fr_auto_1.4fr] md:gap-8">
            <p className="font-anton text-3xl uppercase leading-none text-crier md:text-4xl">{l.title}</p>
            <ArrowRightIcon className="hidden h-6 w-6 text-crier md:block" />
            <p className="text-lg text-ink/80">{l.body}</p>
          </li>
        )}
      </ul>
    </section>);

}