import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Vocabulary written in a school notebook. */
export function GlossaryNotebook({ story }: TemplateProps) {
  return (
    <section className="w-full bg-crier px-6 py-16 md:py-20">
      <div className="relative mx-auto max-w-3xl bg-white py-8 pl-16 pr-8 shadow-[0_30px_60px_rgba(0,0,0,0.3)]">
        <span className="absolute inset-y-0 left-12 w-px bg-tc-tomato/60" aria-hidden />
        <p className="font-marker text-2xl text-crier">New words — {story.short}</p>
        <ul className="mt-4">
          {story.terms.map((t) =>
          <li key={t.term} className="border-b border-criersoft/50 py-3 font-marker text-lg text-ink"><span className="text-crier">{t.term}</span> = {t.meaning}</li>
          )}
        </ul>
      </div>
    </section>);

}