import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Newspaper columns: a figure heads each, a short dispatch follows. */
export function StatsBroadsheet({ story }: TemplateProps) {
  return (
    <section className="w-full bg-canvas px-6 py-16 text-ink md:px-14 md:py-20">
      <div className="flex items-end justify-between border-b-4 border-double border-ink pb-3">
        <h2 className="font-serif text-4xl md:text-6xl">The Figures</h2>
        <p className="font-mono text-xs">{story.place} · {story.period}</p>
      </div>
      <div className="grid md:grid-cols-4">
        {story.stats.map((s, i) =>
        <article key={s.label} className={`py-6 md:px-6 ${i ? 'border-t border-ink/30 md:border-l md:border-t-0' : 'md:pl-0'}`}>
            <p className="font-serif text-6xl leading-none">{s.value}</p>
            <p className="mt-3 border-t border-ink pt-3 text-sm leading-relaxed">{s.label}</p>
          </article>
        )}
      </div>
    </section>);

}