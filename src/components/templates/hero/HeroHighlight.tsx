import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Title with each line given a solid blue highlight behind the type. */
export function HeroHighlight({ story }: TemplateProps) {
  return (
    <section className="grid w-full items-center gap-10 bg-white px-6 py-14 text-ink md:grid-cols-12 md:px-14 md:py-20">
      <div className="md:col-span-7">
        <p className="font-mono text-xs text-crier">{story.kicker}</p>
        <h1 className="mt-5 font-tight text-5xl font-extrabold leading-[1.18] tracking-[-0.05em] md:text-7xl">
          <span className="bg-crier box-decoration-clone px-3 text-white">{story.title}</span>
        </h1>
        <p className="mt-8 max-w-xl text-lg leading-relaxed text-ink/75">{story.hook}</p>
      </div>
      <img src={story.image} alt={story.imageAlt} className="aspect-[4/5] w-full rounded-[24px] object-cover md:col-span-5" />
    </section>);

}