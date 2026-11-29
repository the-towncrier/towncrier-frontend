import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Reading column broken halfway by a full-width pull quote. */
export function ProsePullQuoteBreak({ story }: TemplateProps) {
  const mid = Math.ceil(story.body.length / 2);
  const col = (ps: string[]) =>
  <div className="mx-auto max-w-2xl space-y-5 text-lg leading-[1.75] text-ink">{ps.map((p, i) => <p key={i}>{p}</p>)}</div>;

  return (
    <section className="w-full bg-white py-16 md:py-20">
      <div className="px-6">{col(story.body.slice(0, mid))}</div>
      <blockquote className="my-12 bg-crierlight px-6 py-12 text-center md:px-14">
        <p className="mx-auto max-w-4xl font-serif text-4xl italic leading-tight text-ink md:text-5xl">“{story.quote.text}”</p>
        <footer className="mt-3 font-mono text-xs text-ink/70">{story.quote.by}</footer>
      </blockquote>
      <div className="px-6">{col(story.body.slice(mid))}</div>
    </section>);

}