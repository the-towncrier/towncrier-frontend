import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** No image, all type: centred title on solid blue. Works for any story. */
export function HeroCentered({ story }: TemplateProps) {
  return (
    <section className="flex min-h-[600px] w-full flex-col items-center justify-center bg-crier px-6 py-20 text-center text-white">
      <p className="font-mono text-xs text-criersoft">{story.kicker} · {story.period}</p>
      <h1 className="mt-6 max-w-5xl font-tight text-5xl font-extrabold leading-[0.95] tracking-[-0.055em] md:text-8xl">{story.title}</h1>
      <p className="mt-8 max-w-2xl font-serif text-2xl italic text-white/85">{story.hook}</p>
      <p className="mt-10 font-mono text-xs text-criersoft">{story.readMinutes} min · {story.place}</p>
    </section>);

}