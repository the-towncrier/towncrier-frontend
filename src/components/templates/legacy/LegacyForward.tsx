import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** A forward timeline: from the story's moment to the present day. */
export function LegacyForward({ story }: TemplateProps) {
  return (
    <section className="w-full bg-white px-6 py-16 text-ink md:px-14 md:py-20">
      <h2 className="font-tight text-4xl font-extrabold tracking-[-0.05em] md:text-5xl">What happened next</h2>
      <ol className="relative mt-12 grid gap-8 md:grid-cols-[repeat(auto-fit,minmax(200px,1fr))]">
        <span className="absolute left-0 right-0 top-[14px] hidden h-[3px] bg-crier md:block" aria-hidden />
        <li className="relative">
          <span className="relative block h-8 w-8 rounded-full bg-crier" />
          <p className="mt-4 font-mono text-xs text-crier">{story.year}</p>
          <p className="font-tight text-xl font-bold">{story.short}</p>
        </li>
        {story.legacy.map((l) =>
        <li key={l.title} className="relative">
            <span className="relative block h-8 w-8 rounded-full border-[3px] border-crier bg-white" />
            <p className="mt-4 font-mono text-xs text-crier">{l.when ?? 'Later'}</p>
            <p className="font-tight text-xl font-bold">{l.title}</p>
            <p className="mt-1 text-sm text-stone">{l.body}</p>
          </li>
        )}
      </ol>
    </section>);

}