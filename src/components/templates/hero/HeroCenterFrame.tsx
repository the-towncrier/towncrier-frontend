import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** A framed image at the centre, the title split above and below it. */
export function HeroCenterFrame({ story }: TemplateProps) {
  const words = story.title.split(' ');
  const mid = Math.ceil(words.length / 2);
  return (
    <section className="w-full bg-white px-6 py-14 text-center text-ink md:py-20">
      <p className="font-mono text-xs text-crier">{story.kicker}</p>
      <h1 className="mx-auto mt-4 max-w-5xl font-tight text-4xl font-extrabold leading-[1.02] tracking-[-0.05em] md:text-6xl">
        <span className="block">{words.slice(0, mid).join(' ')}</span>
        <img src={story.image} alt="" className="mx-auto my-6 h-56 w-full max-w-md rounded-[20px] object-cover md:h-72" />
        <span className="block">{words.slice(mid).join(' ')}</span>
      </h1>
      <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-ink/75">{story.hook}</p>
    </section>);

}