import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Years since, set huge, with the legacy listed below. */
export function LegacyCountUp({ story }: TemplateProps) {
  const y = parseInt(story.year.replace(/[^\d]/g, ''), 10);
  const since = Number.isFinite(y) ? new Date().getFullYear() - y : null;
  return (
    <section className="w-full bg-crierlight px-6 py-16 text-ink md:px-14 md:py-20">
      <p className="font-anton text-[24vw] leading-[0.8] md:text-[200px]">{since !== null ? since.toLocaleString() : story.year}</p>
      <p className="font-serif text-3xl italic">{since !== null ? 'years later, it still matters.' : 'and it still matters.'}</p>
      <ul className="mt-10 grid gap-6 border-t-2 border-ink pt-6 md:grid-cols-[repeat(auto-fit,minmax(200px,1fr))]">
        {story.legacy.map((l) => <li key={l.title}><p className="font-tight text-lg font-bold">{l.title}</p><p className="text-sm text-ink/75">{l.body}</p></li>)}
      </ul>
    </section>);

}