import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** The takeaways, restated as the last thing a reader sees. */
export function EndingRemember({ story }: TemplateProps) {
  return (
    <section className="grid w-full gap-10 bg-crierlight px-6 py-16 text-ink md:grid-cols-12 md:px-14 md:py-20">
      <h2 className="font-anton text-6xl uppercase leading-[0.9] md:col-span-4 md:text-7xl">If you remember one thing</h2>
      <ol className="space-y-6 md:col-span-8">
        {story.takeaways.map((t, i) =>
        <li key={t} className={`border-b border-ink/15 pb-6 font-tight font-bold leading-snug ${i === 0 ? 'text-3xl md:text-4xl' : 'text-xl text-ink/80'}`}>{t}</li>
        )}
      </ol>
    </section>);

}