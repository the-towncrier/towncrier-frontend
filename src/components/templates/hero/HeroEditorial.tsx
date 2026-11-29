import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { ACCENTS } from '../../../utils/storyAccent';

/** Cream paper, centred serif title, photo in an arch. Quiet and premium. */
export function HeroEditorial({ story }: TemplateProps) {
  const a = ACCENTS[story.accent];
  return (
    <section className="w-full bg-canvas px-6 py-14 text-ink md:px-14 md:py-20">
      <div className="mx-auto max-w-5xl text-center">
        <p className="font-mono text-xs text-ink/60">{story.kicker}</p>
        <h1 className="mx-auto mt-5 max-w-4xl font-serif text-5xl leading-[0.98] md:text-[92px]">{story.title}</h1>
        <div className="mx-auto mt-10 h-[420px] w-full max-w-[460px] overflow-hidden rounded-t-full border-[6px] border-ink">
          <img src={story.image} alt={story.imageAlt} className="h-full w-full object-cover" />
        </div>
        <dl className="mx-auto mt-10 grid max-w-3xl grid-cols-3 border-y border-ink/20 text-left">
          {[
          ['When', story.period],
          ['Where', story.place],
          ['Read', `${story.readMinutes} minutes`]].
          map(([k, v], i) =>
          <div key={k} className={`py-4 ${i ? 'border-l border-ink/20 pl-4' : ''}`}>
              <dt className={`font-mono text-[11px] ${a.onLight}`}>{k}</dt>
              <dd className="mt-1 font-tight text-base font-semibold tracking-tight md:text-lg">{v}</dd>
            </div>
          )}
        </dl>
      </div>
    </section>);

}