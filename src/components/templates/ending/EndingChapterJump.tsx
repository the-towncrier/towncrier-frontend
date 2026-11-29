import React from 'react';
import { ArrowUpIcon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';

/** Jump back to any chapter, or to the top. */
export function EndingChapterJump({ story }: TemplateProps) {
  return (
    <section className="w-full bg-white px-6 py-14 text-ink md:px-14">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-ink pb-4">
        <p className="font-tight text-2xl font-bold">Revisit a chapter</p>
        <a href="#top" className="inline-flex items-center gap-2 font-tight font-bold text-crier"><ArrowUpIcon className="h-4 w-4" /> Back to top</a>
      </div>
      <ol className="mt-4 grid gap-x-8 md:grid-cols-2">
        {story.chapters.map((c, i) =>
        <li key={c.title}>
            <a href="#" className="flex items-baseline gap-4 border-b border-hair py-4 transition-colors duration-150 hover:text-crier">
              <span className="font-mono text-xs text-crier">{String(i + 1).padStart(2, '0')}</span>
              <span className="font-tight text-lg font-bold">{c.title}</span>
            </a>
          </li>
        )}
      </ol>
    </section>);

}