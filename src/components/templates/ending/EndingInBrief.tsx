import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** The whole story in a few beats: a compact timeline recap to close on. */
export function EndingInBrief({ story }: TemplateProps) {
  return (
    <section className="w-full bg-crierlight px-6 py-16 text-ink md:px-14 md:py-20">
      <p className="font-mono text-xs text-crier">The story in brief</p>
      <h2 className="mt-2 max-w-3xl font-tight text-4xl font-extrabold leading-tight tracking-[-0.05em]">{story.title}</h2>
      <ol className="mt-10 grid gap-6 md:grid-cols-[repeat(auto-fit,minmax(200px,1fr))]">
        {story.timeline.map((e) =>
        <li key={e.year + e.title} className="border-t-4 border-crier pt-4">
            <p className="font-anton text-3xl text-crier">{e.year}</p>
            <p className="mt-1 font-tight text-lg font-bold leading-snug">{e.title}</p>
          </li>
        )}
      </ol>
    </section>);

}