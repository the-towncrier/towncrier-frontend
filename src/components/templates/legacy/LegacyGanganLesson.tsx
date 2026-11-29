import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { Gangan } from '../../mascot/Gangan';

/** Gangan sums up the lesson in one line. */
export function LegacyGanganLesson({ story }: TemplateProps) {
  const lesson = story.takeaways[story.takeaways.length - 1] ?? story.legacy[0]?.title;
  return (
    <section className="grid w-full items-center gap-8 bg-crier px-6 py-16 text-white md:grid-cols-[220px_1fr] md:px-14 md:py-20">
      <Gangan mood="listening" size={200} trackCursor={false} label="Gangan" />
      <div>
        <p className="font-mono text-xs text-tc-sun">The lesson, according to Gangan</p>
        <p className="mt-3 font-serif text-4xl italic leading-tight md:text-5xl">{lesson}</p>
        <ul className="mt-6 flex flex-wrap gap-2">{story.legacy.map((l) => <li key={l.title} className="rounded-full bg-white/15 px-4 py-1.5 text-sm">{l.title}</li>)}</ul>
      </div>
    </section>);

}