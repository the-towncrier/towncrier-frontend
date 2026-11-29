import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Opens with a dictionary entry for the story's key word, then the title. */
export function HeroTermLead({ story }: TemplateProps) {
  const t = story.terms[0];
  return (
    <section className="grid w-full gap-10 bg-white px-6 py-14 text-ink md:grid-cols-12 md:px-14 md:py-20">
      <div className="md:col-span-7">
        <dl className="border-l-4 border-crier pl-6">
          <dt className="font-serif text-5xl md:text-6xl">{t.term}</dt>
          <dd className="mt-3 max-w-lg text-lg leading-relaxed text-ink/75">{t.meaning}</dd>
        </dl>
        <h1 className="mt-12 font-tight text-4xl font-extrabold leading-[1.02] tracking-[-0.05em] md:text-6xl">{story.title}</h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink/75">{story.hook}</p>
      </div>
      <img src={story.image} alt={story.imageAlt} className="aspect-[3/4] w-full rounded-[24px] object-cover md:col-span-5" />
    </section>);

}