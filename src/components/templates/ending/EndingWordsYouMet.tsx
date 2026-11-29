import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** The key words from the story, gathered at the end as a quick reference. */
export function EndingWordsYouMet({ story }: TemplateProps) {
  return (
    <section className="w-full bg-white px-6 py-16 text-ink md:px-14 md:py-20">
      <div className="grid gap-10 md:grid-cols-12">
        <div className="md:col-span-4">
          <p className="font-mono text-xs text-crier">Before you go</p>
          <h2 className="mt-2 font-tight text-4xl font-extrabold leading-tight tracking-[-0.05em]">Words you met in this story</h2>
        </div>
        <dl className="divide-y divide-hair border-y border-hair md:col-span-8">
          {story.terms.map((t) =>
          <div key={t.term} className="grid gap-2 py-5 md:grid-cols-[200px_1fr]">
              <dt className="font-tight text-xl font-bold text-crier">{t.term}</dt>
              <dd className="leading-relaxed text-ink/80">{t.meaning}</dd>
            </div>
          )}
        </dl>
      </div>
    </section>);

}