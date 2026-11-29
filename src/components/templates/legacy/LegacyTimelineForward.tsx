import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Legacy items on a horizontal line running to "today". */
export function LegacyTimelineForward({ story }: TemplateProps) {
  return (
    <section className="w-full bg-crierdeep px-6 py-16 text-white md:px-14 md:py-20">
      <h2 className="font-anton text-5xl uppercase md:text-7xl">Echoes</h2>
      <ol className="relative mt-12 grid gap-8 md:grid-cols-[repeat(auto-fit,minmax(180px,1fr))]">
        <span className="absolute left-0 right-0 top-[9px] hidden h-0.5 bg-criersoft/40 md:block" aria-hidden />
        {story.legacy.map((l) =>
        <li key={l.title} className="relative">
            <span className="relative block h-5 w-5 rounded-full border-4 border-crierdeep bg-tc-sun" />
            <p className="mt-4 font-mono text-xs text-criersoft">{l.when ?? 'Later'}</p>
            <p className="mt-1 font-tight text-xl font-bold">{l.title}</p>
            <p className="mt-1 text-sm text-white/75">{l.body}</p>
          </li>
        )}
        <li className="relative">
          <span className="relative block h-5 w-5 rounded-full border-4 border-crierdeep bg-white" />
          <p className="mt-4 font-mono text-xs text-tc-sun">Today</p>
          <p className="mt-1 font-tight text-xl font-bold">You’re reading about it.</p>
        </li>
      </ol>
    </section>);

}