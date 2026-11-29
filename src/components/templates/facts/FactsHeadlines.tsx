import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Each fact set as a tabloid headline with a sober sub-deck. */
export function FactsHeadlines({ story }: TemplateProps) {
  return (
    <section className="w-full bg-white px-6 py-16 text-ink md:px-14 md:py-20">
      <div className="flex items-center justify-between border-b-4 border-crier pb-3">
        <p className="font-tight text-3xl font-extrabold tracking-[-0.06em] text-crier">towncrier extra</p>
        <p className="font-mono text-xs text-stone">{story.period}</p>
      </div>
      <div className="grid md:grid-cols-2">
        {story.facts.slice(0, 4).map((f, i) =>
        <article key={f.hook} className={`border-b border-hair py-8 md:px-8 ${i % 2 ? 'md:border-l' : 'md:pl-0'}`}>
            <h3 className="font-anton text-4xl uppercase leading-[0.95] md:text-5xl">{f.hook}</h3>
            <p className="mt-3 font-serif text-xl italic text-stone">{f.reveal}</p>
          </article>
        )}
      </div>
    </section>);

}