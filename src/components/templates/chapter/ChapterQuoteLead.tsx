import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** An epigraph above the chapter title, like a novel. */
export function ChapterQuoteLead({ story }: TemplateProps) {
  const i = Math.min(1, story.chapters.length - 1);
  const ch = story.chapters[i];
  const p = story.people[i % Math.max(1, story.people.length)];
  return (
    <section className="w-full bg-white px-6 py-20 text-ink md:px-14">
      <div className="ml-auto max-w-sm text-right">
        <p className="font-serif text-xl italic leading-snug text-stone">“{p?.line ?? story.quote.text}”</p>
        <p className="mt-2 font-mono text-xs text-crier">— {p?.name ?? story.quote.by}</p>
      </div>
      <p className="mt-14 font-mono text-xs text-crier">Chapter {i + 1}</p>
      <h2 className="mt-2 max-w-4xl font-tight text-5xl font-extrabold tracking-[-0.05em] md:text-7xl">{ch.title}</h2>
      <p className="mt-4 max-w-2xl text-lg text-stone">{ch.body}</p>
    </section>);

}