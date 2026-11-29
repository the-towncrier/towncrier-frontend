import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { ACCENTS } from '../../../utils/storyAccent';

/** Names as huge rows, roles and lines alongside. Typographic and fast to scan. */
export function PeopleRoster({ story }: TemplateProps) {
  const a = ACCENTS[story.accent];
  return (
    <section className="w-full bg-ink py-16 text-bone md:py-20">
      <p className={`px-6 font-mono text-xs md:px-14 ${a.onDark}`}>The people in this story</p>
      <ul className="mt-6 border-t border-line">
        {story.people.map((p) =>
        <li key={p.name} className="grid gap-2 border-b border-line px-6 py-6 md:grid-cols-12 md:items-baseline md:px-14">
            <span className="font-anton text-5xl uppercase leading-none md:col-span-6 md:text-7xl">{p.name}</span>
            <span className="font-mono text-xs text-bone/50 md:col-span-3">{p.role}</span>
            <span className="text-base text-bone/75 md:col-span-3">{p.line}</span>
          </li>
        )}
      </ul>
    </section>);

}