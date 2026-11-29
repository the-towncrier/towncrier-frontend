import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Half image, half blue type panel. */
export function HeroSplitScreen({ story }: TemplateProps) {
  return (
    <section className="grid min-h-[620px] w-full md:grid-cols-2">
      <img src={story.image} alt={story.imageAlt} className="h-[360px] w-full object-cover md:h-full" />
      <div className="flex flex-col justify-between bg-crier p-8 text-white md:p-14">
        <p className="font-mono text-xs text-criersoft">{story.kicker} · {story.period}</p>
        <div>
          <h1 className="font-anton text-6xl uppercase leading-[0.88] md:text-8xl">{story.title}</h1>
          <p className="mt-6 max-w-md text-lg text-white/85">{story.hook}</p>
        </div>
        <p className="mt-10 font-mono text-xs text-criersoft">{story.readMinutes} min read · {story.place}</p>
      </div>
    </section>);

}