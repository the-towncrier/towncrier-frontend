import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { TowncrierMark } from '../../brand/TowncrierLogo';

/** Rolling end credits: who's in it, where it came from. */
export function EndingCredits({ story }: TemplateProps) {
  const rows: [string, string][] = [
  ['Written by', 'Gangan, from your prompt'],
  ['Prompt', `“${story.prompt}”`],
  ...story.people.map((p) => [p.role, p.name] as [string, string]),
  ['Sources', `${story.sources.length} records`]];

  return (
    <section className="w-full bg-black px-6 py-20 text-center text-bone md:py-28">
      <TowncrierMark className="mx-auto h-10 w-10 text-criersoft" />
      <h2 className="mt-6 font-serif text-5xl italic md:text-7xl">{story.title}</h2>
      <dl className="mx-auto mt-12 max-w-2xl space-y-5">
        {rows.map(([k, v]) =>
        <div key={k + v} className="grid gap-1 md:grid-cols-2 md:gap-8">
            <dt className="font-mono text-xs uppercase tracking-[0.18em] text-bone/45 md:text-right">{k}</dt>
            <dd className="font-tight text-xl md:text-left">{v}</dd>
          </div>
        )}
      </dl>
      <p className="mt-16 font-anton text-3xl uppercase tracking-wide text-criersoft">The end. (For now.)</p>
    </section>);

}