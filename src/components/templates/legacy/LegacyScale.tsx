import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Legacy items sized from local to global: the reach grows as you read down. */
export function LegacyScale({ story }: TemplateProps) {
  const n = story.legacy.length;
  return (
    <section className="w-full bg-ink px-6 py-16 text-bone md:px-14 md:py-20">
      <p className="font-mono text-xs text-criersoft">How far it reached</p>
      <ul className="mt-8 space-y-6">
        {story.legacy.map((l, i) =>
        <li key={l.title} className="grid items-baseline gap-2 border-b border-line pb-6 md:grid-cols-[1fr_320px]">
            <p className="font-anton uppercase leading-[0.9] text-criersoft" style={{ fontSize: `clamp(32px, ${3 + i / Math.max(1, n - 1) * 4}vw, ${48 + i * 18}px)` }}>{l.title}</p>
            <p className="text-bone/65">{l.body}</p>
          </li>
        )}
      </ul>
    </section>);

}