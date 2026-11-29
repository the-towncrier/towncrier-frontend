import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** "You finished" with what the reader just covered. One big line, small supporting counts. */
export function EndingProgress({ story }: TemplateProps) {
  const counts = [
  { n: story.readMinutes, l: 'minutes read' },
  { n: story.chapters.length, l: story.chapters.length === 1 ? 'chapter' : 'chapters' },
  { n: story.terms.length, l: story.terms.length === 1 ? 'new word' : 'new words' },
  { n: story.places.length, l: story.places.length === 1 ? 'place visited' : 'places visited' }];

  return (
    <section className="w-full bg-crier px-6 py-16 text-white md:px-14 md:py-20">
      <p className="font-mono text-xs text-tc-sun">Story complete</p>
      <h2 className="mt-3 max-w-4xl font-tight text-5xl font-extrabold leading-[0.95] tracking-[-0.05em] md:text-7xl">You now know more about {story.short} than most people.</h2>
      <dl className="mt-12 flex flex-wrap gap-x-12 gap-y-6 border-t border-white/20 pt-6">
        {counts.map((c) => <div key={c.l}><dt className="sr-only">{c.l}</dt><dd className="font-anton text-5xl">{c.n}</dd><dd className="text-sm text-criersoft">{c.l}</dd></div>)}
      </dl>
    </section>);

}