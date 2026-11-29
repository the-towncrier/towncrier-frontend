import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Paragraphs with numbered source notes at the foot. */
export function ProseFootnotes({ story }: TemplateProps) {
  const n = Math.max(1, story.sources.length);
  return (
    <section className="w-full bg-white px-6 py-16 text-ink md:py-20">
      <div className="mx-auto max-w-2xl">
        <div className="space-y-5 text-lg leading-[1.75]">
          {story.body.map((p, i) =>
          <p key={i}>{p}<sup className="ml-0.5 font-mono text-xs text-crier"><a href={`#fn-${story.id}-${i % n}`}>{i % n + 1}</a></sup></p>
          )}
        </div>
        <ol className="mt-10 space-y-2 border-t border-hair pt-4 text-sm text-stone">
          {story.sources.map((s, i) => <li key={s} id={`fn-${story.id}-${i}`}><span className="mr-2 font-mono text-crier">{i + 1}</span>{s}</li>)}
        </ol>
      </div>
    </section>);

}