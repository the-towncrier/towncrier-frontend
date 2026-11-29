import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** A Swiss-style poster grid: one cell per term, hairlines between. */
export function GlossaryPoster({ story }: TemplateProps) {
  return (
    <section className="w-full bg-paperwhite px-6 py-16 text-ink md:px-14 md:py-20">
      <div className="grid border-l border-t border-ink sm:grid-cols-2 lg:grid-cols-3">
        {story.terms.map((t, i) =>
        <div key={t.term} className={`flex min-h-[200px] flex-col border-b border-r border-ink p-6 ${i === 0 ? 'bg-crier text-white' : ''}`}>
            <span className="font-mono text-xs opacity-70">{String(i + 1).padStart(2, '0')}</span>
            <p className="mt-auto font-tight text-3xl font-extrabold tracking-[-0.05em]">{t.term}</p>
            <p className="mt-2 text-sm opacity-80">{t.meaning}</p>
          </div>
        )}
      </div>
    </section>);

}