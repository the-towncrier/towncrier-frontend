import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** The reader's question in a bubble; the story answers as the title. */
export function HeroInterview({ story }: TemplateProps) {
  return (
    <section className="w-full bg-crierlight px-6 py-16 md:px-14 md:py-24">
      <div className="mx-auto max-w-5xl">
        <p className="ml-auto max-w-md rounded-[24px] rounded-br-[6px] bg-white px-6 py-4 text-right text-lg text-ink shadow-sm">{story.prompt}</p>
        <p className="mt-2 text-right font-mono text-[11px] text-stone">You asked</p>
        <div className="mt-10 rounded-[32px] bg-crier p-8 text-white md:p-12">
          <p className="font-mono text-xs text-criersoft">Gangan answered with a story</p>
          <h1 className="mt-3 font-anton text-5xl uppercase leading-[0.9] md:text-7xl">{story.title}</h1>
          <div className="mt-6 grid gap-6 md:grid-cols-[1fr_260px]">
            <p className="text-lg text-white/85">{story.hook}</p>
            <img src={story.image} alt={story.imageAlt} className="h-[180px] w-full rounded-[18px] object-cover" />
          </div>
        </div>
      </div>
    </section>);

}