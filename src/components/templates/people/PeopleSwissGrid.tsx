import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Names in a strict typographic grid. No photos needed. */
export function PeopleSwissGrid({ story }: TemplateProps) {
  return (
    <section className="w-full bg-paperwhite px-6 py-16 text-ink md:px-14 md:py-20">
      <div className="grid border-l border-t border-ink sm:grid-cols-2 lg:grid-cols-3">
        {story.people.map((p, i) =>
        <div key={p.name} className={`flex min-h-[240px] flex-col border-b border-r border-ink p-6 ${i === 0 ? 'bg-crier text-white' : ''}`}>
            <span className="font-mono text-xs opacity-70">{p.role}</span>
            <p className="mt-auto font-tight text-4xl font-extrabold leading-[0.95] tracking-[-0.05em]">{p.name}</p>
            <p className="mt-3 text-sm opacity-80">{p.line}</p>
          </div>
        )}
      </div>
    </section>);

}