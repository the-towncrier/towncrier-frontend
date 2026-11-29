import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** A front page: masthead, screaming headline, photo and sub-deck. */
export function HeroTabloid({ story }: TemplateProps) {
  return (
    <section className="w-full bg-white px-6 py-10 text-ink md:px-14">
      <div className="flex items-end justify-between border-b-[6px] border-crier pb-3">
        <p className="font-tight text-4xl font-extrabold tracking-[-0.07em] text-crier md:text-6xl">the towncrier</p>
        <p className="text-right font-mono text-[11px] text-stone">{story.place}<br />{story.period}</p>
      </div>
      <h1 className="mt-6 font-anton text-6xl uppercase leading-[0.86] md:text-[128px]">{story.title}</h1>
      <div className="mt-6 grid gap-6 border-t-2 border-ink pt-6 md:grid-cols-12">
        <img src={story.image} alt={story.imageAlt} className="h-[300px] w-full object-cover md:col-span-8 md:h-[380px]" />
        <div className="md:col-span-4">
          <p className="font-serif text-2xl leading-snug">{story.hook}</p>
          <p className="mt-4 text-stone">{story.summary}</p>
          <p className="mt-6 inline-block bg-tc-sun px-3 py-1 font-mono text-xs">{story.readMinutes} MIN READ</p>
        </div>
      </div>
    </section>);

}