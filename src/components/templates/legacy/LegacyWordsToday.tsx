import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Words and names from the story still in use today. */
export function LegacyWordsToday({ story }: TemplateProps) {
  return (
    <section className="w-full bg-crierlight px-6 py-16 md:px-14 md:py-20">
      <h2 className="font-tight text-4xl font-extrabold tracking-[-0.05em] text-ink">Still said today</h2>
      <ul className="mt-8 flex flex-wrap gap-3">
        {[...story.terms.map((t) => t.term), ...story.places.map((p) => p.name)].map((w, i) =>
        <li key={w} className={`rounded-full px-5 py-2.5 font-tight text-lg font-bold ${i % 3 === 0 ? 'bg-crier text-white' : i % 3 === 1 ? 'bg-white text-crier' : 'bg-criersoft text-ink'}`}>{w}</li>
        )}
      </ul>
      <p className="mt-6 max-w-2xl text-stone">{story.legacy[0]?.body}</p>
    </section>);

}