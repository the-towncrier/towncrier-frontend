import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** The key takeaways as large statements across the width. */
export function IntroTakeaways({ story }: TemplateProps) {
  return (
    <section className="w-full bg-white px-6 py-16 text-ink md:px-14 md:py-20">
      <h2 className="font-tight text-lg font-bold text-crier">If you remember nothing else</h2>
      <ul className="mt-8 grid gap-x-10 md:grid-cols-[repeat(auto-fit,minmax(260px,1fr))]">
        {story.takeaways.map((t) =>
        <li key={t} className="border-t-[6px] border-crier pt-5 font-tight text-2xl font-bold leading-tight tracking-[-0.03em] md:text-3xl">{t}</li>
        )}
      </ul>
    </section>);

}