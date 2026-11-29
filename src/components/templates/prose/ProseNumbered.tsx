import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Numbered paragraphs, easy to cite in class. */
export function ProseNumbered({ story }: TemplateProps) {
  return (
    <section className="w-full bg-white px-6 py-16 text-ink md:py-20">
      <ol className="mx-auto max-w-3xl space-y-6">
        {story.body.map((p, i) =>
        <li key={i} className="grid grid-cols-[48px_1fr] gap-4">
            <span className="pt-1 text-right font-mono text-sm text-crier">¶{i + 1}</span>
            <p className="text-lg leading-[1.75]">{p}</p>
          </li>
        )}
      </ol>
    </section>);

}