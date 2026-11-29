import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** A metro line: each event is a station. */
export function TimelineMetro({ story }: TemplateProps) {
  return (
    <section className="w-full overflow-x-auto bg-white px-6 py-16 text-ink md:px-14 md:py-20">
      <div className="flex items-center gap-3">
        <span className="rounded-md bg-crier px-2 py-1 font-anton text-lg text-white">T1</span>
        <h2 className="font-tight text-2xl font-bold">The {story.short} Line</h2>
      </div>
      <ol className="relative mt-12 flex min-w-[720px] justify-between">
        <span className="absolute left-0 right-0 top-[11px] h-[8px] rounded-full bg-crier" aria-hidden />
        {story.timeline.map((e, i) =>
        <li key={e.year + e.title} className="relative flex w-40 flex-col items-center text-center">
            <span className="h-[30px] w-[30px] rounded-full border-[6px] border-crier bg-white" />
            <p className={`mt-3 font-tight text-lg font-bold leading-tight ${i % 2 ? 'md:mt-3' : ''}`}>{e.title}</p>
            <p className="font-mono text-xs text-crier">{e.year}</p>
          </li>
        )}
      </ol>
    </section>);

}