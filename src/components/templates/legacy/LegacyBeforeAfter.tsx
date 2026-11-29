import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Two columns: the world before, and after. */
export function LegacyBeforeAfter({ story }: TemplateProps) {
  const first = story.timeline[0];
  return (
    <section className="grid w-full md:grid-cols-2">
      <div className="bg-paperwhite px-6 py-14 text-ink md:px-12">
        <p className="font-anton text-6xl uppercase text-ink/20 md:text-8xl">Before</p>
        <p className="mt-4 font-mono text-xs text-stone">{first?.year}</p>
        <p className="mt-2 text-xl leading-relaxed">{first?.body ?? story.hook}</p>
      </div>
      <div className="bg-crier px-6 py-14 text-white md:px-12">
        <p className="font-anton text-6xl uppercase text-tc-sun md:text-8xl">After</p>
        <ul className="mt-6 space-y-4">
          {story.legacy.map((l) => <li key={l.title}><p className="font-tight text-xl font-bold">{l.title}</p><p className="text-white/80">{l.body}</p></li>)}
        </ul>
      </div>
    </section>);

}