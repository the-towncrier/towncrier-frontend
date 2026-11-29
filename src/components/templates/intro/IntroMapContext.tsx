import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { RouteMap } from '../kit/RouteMap';

/** Summary with a small locator map, so readers know where they are. */
export function IntroMapContext({ story }: TemplateProps) {
  return (
    <section className="grid w-full gap-10 bg-white px-6 py-16 text-ink md:grid-cols-12 md:px-14 md:py-20">
      <div className="md:col-span-7">
        <p className="font-mono text-xs text-crier">Where &amp; when</p>
        <p className="mt-2 font-anton text-5xl uppercase leading-none md:text-6xl">{story.place}</p>
        <p className="mt-1 font-serif text-2xl italic text-stone">{story.period}</p>
        <p className="mt-6 max-w-xl text-lg leading-relaxed">{story.summary}</p>
      </div>
      <div className="rounded-[24px] bg-crierlight p-4 md:col-span-5">
        <RouteMap places={story.places} className="h-[300px]" />
        <p className="mt-2 font-mono text-[10px] text-stone">{story.routeNote}</p>
      </div>
    </section>);

}