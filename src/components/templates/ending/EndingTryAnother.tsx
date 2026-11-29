import React from 'react';
import { SparklesIcon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';

/** Suggested follow-up prompts for AI Studio, built from this story. */
export function EndingTryAnother({ story }: TemplateProps) {
  const prompts = [
  ...story.people.slice(1, 3).map((p) => `Who was ${p.name}?`),
  ...story.places.slice(0, 2).map((p) => `The history of ${p.name}`),
  ...story.related.slice(0, 2).map((r) => r.title.replace(/\u200b/g, ''))];

  return (
    <section className="w-full bg-crier px-6 py-16 text-white md:px-14 md:py-20">
      <h2 className="font-tight text-4xl font-extrabold tracking-[-0.05em] md:text-5xl">Ask Gangan next</h2>
      <p className="mt-2 text-criersoft">One token, one new interactive story.</p>
      <ul className="mt-8 flex flex-wrap gap-3">
        {prompts.map((p) =>
        <li key={p}>
            <a href="#" className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 font-tight font-bold text-crier transition-colors duration-150 hover:bg-tc-sun hover:text-ink">
              <SparklesIcon className="h-4 w-4" /> {p}
            </a>
          </li>
        )}
      </ul>
    </section>);

}