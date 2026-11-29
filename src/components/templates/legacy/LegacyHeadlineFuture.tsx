import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Legacy written as newspaper headlines from later years. */
export function LegacyHeadlineFuture({ story }: TemplateProps) {
  return (
    <section className="w-full bg-crier px-6 py-16 md:px-14 md:py-20">
      <div className="grid gap-4 md:grid-cols-2">
        {story.legacy.map((l, i) =>
        <article key={l.title} className={`bg-paperwhite p-6 text-ink ${i === 0 ? 'md:col-span-2' : ''}`}>
            <p className="flex justify-between border-b-2 border-ink pb-2 font-mono text-[11px]"><span>THE TOWNCRIER</span><span>{l.when ?? 'Later'}</span></p>
            <h3 className={`mt-3 font-serif leading-tight ${i === 0 ? 'text-5xl' : 'text-3xl'}`}>{l.title}</h3>
            <p className="mt-2 text-ink/75">{l.body}</p>
          </article>
        )}
      </div>
    </section>);

}