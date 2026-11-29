import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** The photo seen through a tall rounded window cut into a blue wall. */
export function HeroWindow({ story }: TemplateProps) {
  return (
    <section className="grid w-full items-center gap-10 bg-crier px-6 py-14 text-white md:grid-cols-12 md:px-14 md:py-20">
      <div className="mx-auto w-full max-w-[380px] md:col-span-5">
        <img src={story.image} alt={story.imageAlt} className="aspect-[3/4] w-full rounded-t-full rounded-b-[24px] object-cover ring-[10px] ring-crierdeep" />
      </div>
      <div className="md:col-span-7">
        <p className="font-mono text-xs text-criersoft">{story.kicker}</p>
        <h1 className="mt-4 font-anton text-6xl uppercase leading-[0.9] md:text-8xl">{story.title}</h1>
        <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/85">{story.hook}</p>
      </div>
    </section>);

}