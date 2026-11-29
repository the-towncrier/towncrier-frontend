import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Full blue room, wide serif text: an immersive interlude. */
export function ProseBlueRoom({ story }: TemplateProps) {
  return (
    <section className="w-full bg-crier px-6 py-20 text-white md:px-14 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-12">
        <p className="font-anton text-8xl leading-none text-criersoft md:col-span-3 md:text-[140px]">{story.year}</p>
        <div className="space-y-6 font-serif text-2xl leading-[1.5] md:col-span-9 md:text-[28px]">
          {story.body.map((p, i) => <p key={i}>{p}</p>)}
        </div>
      </div>
    </section>);

}