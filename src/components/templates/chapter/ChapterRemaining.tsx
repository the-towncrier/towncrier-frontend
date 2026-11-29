import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Shows progress as chapters left, with dots for each. */
export function ChapterRemaining({ story }: TemplateProps) {
  const n = story.chapters.length;
  const i = Math.min(2, n - 1);
  const ch = story.chapters[i];
  const left = n - i - 1;
  return (
    <section className="w-full bg-white px-6 py-16 text-center text-ink md:py-20">
      <div className="flex justify-center gap-2" aria-hidden>
        {story.chapters.map((c, k) => <span key={c.title} className={`h-2.5 rounded-full ${k < i ? 'w-2.5 bg-crier' : k === i ? 'w-10 bg-tc-sun' : 'w-2.5 bg-hair'}`} />)}
      </div>
      <h2 className="mx-auto mt-8 max-w-3xl font-tight text-5xl font-extrabold tracking-[-0.05em] md:text-6xl">{ch.title}</h2>
      <p className="mx-auto mt-4 max-w-xl text-lg text-stone">{ch.body}</p>
      <p className="mt-6 font-mono text-xs text-crier">{left === 0 ? 'Final chapter' : `${left} chapter${left === 1 ? '' : 's'} to go`}</p>
    </section>);

}