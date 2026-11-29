import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Two oversized labels, WHERE and WHEN, then the summary. */
export function IntroWhereWhen({ story }: TemplateProps) {
  return (
    <section className="w-full bg-paperwhite px-6 py-16 text-ink md:px-14 md:py-20">
      <div className="grid gap-8 md:grid-cols-2">
        {[{ k: 'Where', v: story.place }, { k: 'When', v: story.period }].map((x) =>
        <div key={x.k} className="border-t-4 border-crier pt-4">
            <p className="font-mono text-xs text-crier">{x.k}</p>
            <p className="mt-2 font-anton text-5xl uppercase leading-[0.95] md:text-6xl">{x.v}</p>
          </div>
        )}
      </div>
      <p className="mt-12 max-w-3xl text-xl leading-relaxed text-stone">{story.summary}</p>
    </section>);

}