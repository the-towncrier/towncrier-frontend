import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Paragraphs with key terms explained in the margin. */
export function ProseMarginNotes({ story }: TemplateProps) {
  return (
    <section className="w-full bg-white px-6 py-16 text-ink md:px-14 md:py-24">
      <div className="mx-auto max-w-5xl space-y-10">
        {story.body.map((p, i) => {
          const term = story.terms[i];
          return (
            <div key={i} className="grid gap-4 md:grid-cols-[1fr_240px] md:gap-12">
              <p className="text-[19px] leading-[1.75] text-ink/85">{p}</p>
              {term &&
              <aside className="border-l-[3px] border-crier pl-4">
                  <p className="font-tight font-bold text-crier">{term.term}</p>
                  <p className="mt-1 text-sm text-stone">{term.meaning}</p>
                </aside>
              }
            </div>);

        })}
      </div>
    </section>);

}