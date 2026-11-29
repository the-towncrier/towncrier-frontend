import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Each event as a tear-off calendar page. */
export function TimelineCalendar({ story }: TemplateProps) {
  return (
    <section className="w-full bg-crierlight px-6 py-16 md:px-14 md:py-20">
      <h2 className="font-tight text-4xl font-extrabold tracking-[-0.05em] text-crier md:text-5xl">Mark the dates</h2>
      <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-[repeat(auto-fit,minmax(200px,1fr))]">
        {story.timeline.map((e) =>
        <li key={e.year + e.title} className="overflow-hidden rounded-[18px] bg-white shadow-[0_10px_30px_rgba(31,60,136,0.1)]">
            <div className="flex justify-center gap-6 bg-crier py-2" aria-hidden>
              <span className="h-3 w-3 rounded-full bg-crierlight" /><span className="h-3 w-3 rounded-full bg-crierlight" />
            </div>
            <div className="p-5 text-center">
              <p className="font-anton text-5xl leading-none text-crier">{e.year}</p>
              <p className="mt-3 font-tight text-lg font-bold text-ink">{e.title}</p>
              <p className="mt-1 text-sm text-stone">{e.body}</p>
            </div>
          </li>
        )}
      </ol>
    </section>);

}