import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Big numbered list of what changed. */
export function LegacyNumberedList({ story }: TemplateProps) {
  return (
    <section className="w-full bg-white px-6 py-16 text-ink md:px-14 md:py-20">
      <h2 className="font-tight text-4xl font-extrabold tracking-[-0.05em] md:text-5xl">What it left behind</h2>
      <ol className="mt-10 divide-y divide-hair border-y border-hair">
        {story.legacy.map((l, i) =>
        <li key={l.title} className="grid gap-4 py-6 md:grid-cols-[100px_1fr_1.4fr]">
            <span className="font-anton text-5xl leading-none text-crier">{i + 1}</span>
            <p className="font-tight text-2xl font-bold">{l.title}</p>
            <p className="text-stone">{l.body}</p>
          </li>
        )}
      </ol>
    </section>);

}