import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** A thick yellow rule beside a clean serif quote. Quiet default. */
export function QuoteSideBar({ story }: TemplateProps) {
  const q = story.quote;
  return (
    <section className="w-full bg-white px-6 py-16 md:py-20">
      <blockquote className="mx-auto max-w-3xl border-l-[10px] border-tc-sun pl-8">
        <p className="font-serif text-3xl leading-snug text-ink md:text-4xl">{q.text}</p>
        <footer className="mt-4 text-stone"><span className="font-tight font-bold text-crier">{q.by}</span> · {q.note}</footer>
      </blockquote>
    </section>);

}