import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** A ruled index card with handwritten notes. */
export function IntroIndexCard({ story }: TemplateProps) {
  return (
    <section className="w-full bg-crierdeep px-6 py-16 md:py-20">
      <div className="mx-auto max-w-3xl rotate-1 bg-white shadow-[0_24px_50px_rgba(0,0,0,0.35)]">
        <p className="border-b-2 border-tc-tomato/60 px-8 pb-3 pt-6 font-marker text-2xl text-crier">{story.short}</p>
        <ul className="px-8 pb-8 pt-2">
          {[story.hook, ...story.takeaways].map((t) =>
          <li key={t} className="border-b border-criersoft/50 py-2 font-marker text-lg leading-8 text-ink">— {t}</li>
          )}
        </ul>
      </div>
    </section>);

}