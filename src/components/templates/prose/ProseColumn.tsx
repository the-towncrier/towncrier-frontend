import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** One calm reading column with a blue drop cap. */
export function ProseColumn({ story }: TemplateProps) {
  return (
    <section className="w-full bg-white px-6 py-16 text-ink md:py-24">
      <div className="mx-auto max-w-[680px] space-y-6 text-[19px] leading-[1.75] text-ink/85">
        {story.body.map((p, i) =>
        <p key={i} className={i === 0 ? 'first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-anton first-letter:text-[84px] first-letter:leading-[0.8] first-letter:text-crier' : ''}>{p}</p>
        )}
      </div>
    </section>);

}