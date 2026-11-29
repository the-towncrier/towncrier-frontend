import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** The reader's question set huge in blue; the story title answers below. */
export function HeroBigQuestion({ story }: TemplateProps) {
  return (
    <section className="w-full bg-white px-6 py-14 text-ink md:px-14 md:py-20">
      <p className="font-mono text-xs text-stone">You asked</p>
      <p className="mt-3 max-w-5xl font-tight text-4xl font-extrabold leading-[1.05] tracking-[-0.05em] text-crier md:text-7xl">{story.prompt}</p>
      <div className="mt-12 grid gap-8 border-t border-hair pt-10 md:grid-cols-12">
        <img src={story.image} alt={story.imageAlt} className="aspect-[4/3] w-full rounded-[20px] object-cover md:col-span-5" />
        <div className="md:col-span-6 md:col-start-7">
          <h1 className="font-tight text-3xl font-extrabold leading-tight tracking-[-0.04em] md:text-4xl">{story.title}</h1>
          <p className="mt-4 text-lg leading-relaxed text-ink/75">{story.hook}</p>
        </div>
      </div>
    </section>);

}