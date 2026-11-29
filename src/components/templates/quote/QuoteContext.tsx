import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** The quote with who, when, where and why it matters beside it. */
export function QuoteContext({ story }: TemplateProps) {
  const q = story.quote;
  return (
    <section className="grid w-full gap-10 bg-white px-6 py-16 text-ink md:grid-cols-12 md:px-14 md:py-20">
      <blockquote className="font-serif text-4xl leading-tight md:col-span-8 md:text-5xl">“{q.text}”</blockquote>
      <dl className="space-y-4 rounded-[22px] bg-crierlight p-6 text-sm md:col-span-4">
        {[['Who', q.by], ['Where', story.place], ['When', story.period], ['Context', q.note]].map(([k, v]) =>
        <div key={k}><dt className="font-mono text-xs text-crier">{k}</dt><dd className="mt-0.5 font-tight text-base font-semibold">{v}</dd></div>
        )}
      </dl>
    </section>);

}