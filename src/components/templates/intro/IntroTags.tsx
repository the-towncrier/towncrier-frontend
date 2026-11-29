import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Summary with tags for every person, place and term in the story. */
export function IntroTags({ story }: TemplateProps) {
  const groups = [
  { label: 'People', items: story.people.map((p) => p.name), cls: 'bg-crier text-white' },
  { label: 'Places', items: story.places.map((p) => p.name), cls: 'bg-criersoft text-ink' },
  { label: 'Terms', items: story.terms.map((t) => t.term), cls: 'bg-crierlight text-crier' }];

  return (
    <section className="w-full bg-white px-6 py-16 text-ink md:px-14 md:py-20">
      <p className="max-w-3xl text-xl leading-relaxed">{story.summary}</p>
      <dl className="mt-10 space-y-4">
        {groups.map((g) =>
        <div key={g.label} className="flex flex-wrap items-center gap-2">
            <dt className="w-20 font-mono text-xs text-stone">{g.label}</dt>
            {g.items.map((t) => <dd key={t} className={`rounded-full px-4 py-1.5 text-sm font-semibold ${g.cls}`}>{t}</dd>)}
          </div>
        )}
      </dl>
    </section>);

}