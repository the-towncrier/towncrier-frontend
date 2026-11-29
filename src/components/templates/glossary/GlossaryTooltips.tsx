import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Every term listed as dotted-underlined words; hover or focus for meaning. */
export function GlossaryTooltips({ story }: TemplateProps) {
  return (
    <section className="w-full bg-white px-6 py-16 text-ink md:py-20">
      <div className="mx-auto max-w-3xl">
        <p className="font-mono text-xs text-crier">Hover or tab through the words</p>
        <p className="mt-6 font-tight text-3xl font-bold leading-[1.6] tracking-[-0.02em] md:text-4xl">
          {story.terms.map((t, i) =>
          <span key={t.term}>
              <span tabIndex={0} className="group relative cursor-help border-b-2 border-dotted border-crier text-crier focus:outline-none">
                {t.term}
                <span role="tooltip" className="pointer-events-none absolute bottom-full left-0 z-10 mb-2 w-64 rounded-[14px] bg-ink p-3 text-sm font-normal leading-snug tracking-normal text-white opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus:opacity-100">{t.meaning}</span>
              </span>
              {i < story.terms.length - 1 ? ' · ' : ''}
            </span>
          )}
        </p>
      </div>
    </section>);

}