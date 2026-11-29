import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Speaker on yellow, words on blue. */
export function QuoteSplitTone({ story }: TemplateProps) {
  const q = story.quote;
  return (
    <section className="grid w-full md:grid-cols-[1fr_2fr]">
      <div className="flex flex-col justify-end bg-crierlight p-8 text-ink md:p-12">
        <p className="font-mono text-xs">Said by</p>
        <p className="mt-2 font-anton text-5xl uppercase leading-[0.9]">{q.by}</p>
        <p className="mt-3 text-sm text-ink/70">{q.note}</p>
      </div>
      <div className="flex items-center bg-crier p-8 text-white md:p-14">
        <p className="font-serif text-4xl leading-tight md:text-6xl">“{q.text}”</p>
      </div>
    </section>);

}