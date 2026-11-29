import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { ACCENTS } from '../../../utils/storyAccent';

/** Title words stacked, alternating sides, with a photo strip through the middle. */
export function HeroStack({ story }: TemplateProps) {
  const a = ACCENTS[story.accent];
  const words = story.title.replace(':', '').split(' ');
  const half = Math.ceil(words.length / 2);
  return (
    <section className="w-full overflow-hidden bg-bone py-14 text-ink md:py-20">
      <h1 className="px-6 font-anton text-6xl uppercase leading-[0.86] md:px-14 md:text-[128px]">{words.slice(0, half).join(' ')}</h1>
      <div className="relative my-6 h-[240px] md:h-[300px]">
        <img src={story.image} alt={story.imageAlt} className="h-full w-full object-cover" />
        <span className={`absolute left-6 top-6 px-3 py-1.5 font-mono text-xs md:left-14 ${a.bg} ${a.on}`}>{story.period}</span>
      </div>
      <h1 className={`px-6 text-right font-anton text-6xl uppercase leading-[0.86] md:px-14 md:text-[128px] ${a.onLight}`} aria-hidden>
        {words.slice(half).join(' ')}
      </h1>
      <p className="mt-8 max-w-xl px-6 text-lg leading-relaxed text-stone md:px-14">{story.hook}</p>
    </section>);

}