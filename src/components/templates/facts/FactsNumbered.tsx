import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** "Five things you didn't know": huge numerals, tight copy. */
export function FactsNumbered({ story }: TemplateProps) {
  return (
    <section className="w-full bg-white px-6 py-16 text-ink md:px-14 md:py-20">
      <h2 className="max-w-3xl font-tight text-4xl font-extrabold leading-[1] tracking-[-0.05em] md:text-6xl">
        {story.facts.length} things you didn’t know about <span className="text-crier">{story.short}</span>
      </h2>
      <ol className="mt-12 grid gap-x-12 md:grid-cols-2">
        {story.facts.map((f, i) =>
        <li key={f.hook} className="flex gap-6 border-t-2 border-ink py-6">
            <span className="font-anton text-7xl leading-[0.8] text-crier">{i + 1}</span>
            <div>
              <p className="font-tight text-xl font-bold tracking-tight">{f.hook}</p>
              <p className="mt-1 text-stone">{f.reveal}</p>
            </div>
          </li>
        )}
      </ol>
    </section>);

}