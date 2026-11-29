import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Summary with three quick facts underneath. */
export function IntroFactStrip({ story }: TemplateProps) {
  return (
    <section className="w-full bg-white text-ink">
      <p className="mx-auto max-w-4xl px-6 py-16 text-center text-2xl leading-relaxed md:py-20">{story.summary}</p>
      <ul className="grid bg-crierlight md:grid-cols-3">
        {story.facts.slice(0, 3).map((f, i) =>
        <li key={f.hook} className={`px-6 py-8 md:px-10 ${i ? 'border-t border-ink/15 md:border-l md:border-t-0' : ''}`}>
            <p className="font-tight text-lg font-bold leading-snug">{f.hook}</p>
            <p className="mt-1 text-sm text-ink/70">{f.reveal}</p>
          </li>
        )}
      </ul>
    </section>);

}