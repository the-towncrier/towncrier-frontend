import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** The whole story in three big lines. */
export function IntroThreeLines({ story }: TemplateProps) {
  const lines = [story.hook, ...story.takeaways].slice(0, 3);
  return (
    <section className="w-full bg-white px-6 py-16 text-ink md:px-14 md:py-20">
      <p className="font-mono text-xs text-crier">The story in three lines</p>
      <ol className="mt-6 divide-y divide-hair border-y border-hair">
        {lines.map((l, i) =>
        <li key={l} className="grid gap-4 py-6 md:grid-cols-[80px_1fr]">
            <span className="font-anton text-5xl leading-none text-crier">{i + 1}</span>
            <span className="font-tight text-2xl font-bold leading-snug tracking-[-0.03em] md:text-3xl">{l}</span>
          </li>
        )}
      </ol>
    </section>);

}