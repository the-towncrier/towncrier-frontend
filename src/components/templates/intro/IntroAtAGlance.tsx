import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** A spec sheet: where, when, who and how long, before the story starts. */
export function IntroAtAGlance({ story }: TemplateProps) {
  const rows = [
  ['Where', story.place],
  ['When', story.period],
  ['Who', story.people.slice(0, 3).map((p) => p.name).join(', ')],
  ['Reading time', `${story.readMinutes} minutes · ${story.chapters.length} chapters`]];

  return (
    <section className="grid w-full gap-10 bg-crier px-6 py-16 text-white md:grid-cols-12 md:px-14 md:py-20">
      <div className="md:col-span-5">
        <h2 className="font-anton text-6xl uppercase leading-[0.88] md:text-8xl">At a<br />glance</h2>
        <p className="mt-6 max-w-sm text-lg text-white/80">{story.summary}</p>
      </div>
      <dl className="md:col-span-7">
        {rows.map(([k, v]) =>
        <div key={k} className="grid gap-1 border-t border-white/25 py-5 md:grid-cols-[160px_1fr]">
            <dt className="font-mono text-xs text-criersoft">{k}</dt>
            <dd className="font-tight text-2xl font-bold tracking-tight">{v}</dd>
          </div>
        )}
      </dl>
    </section>);

}