import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** A magazine cover: masthead, image, and the chapters as cover lines down the side. */
export function HeroCoverLines({ story }: TemplateProps) {
  return (
    <section className="w-full bg-crier px-6 py-12 text-white md:px-14 md:py-16">
      <div className="flex items-end justify-between border-b border-white/25 pb-4">
        <p className="font-anton text-4xl uppercase leading-none md:text-6xl">Towncrier</p>
        <p className="font-mono text-xs text-criersoft">{story.kicker}</p>
      </div>
      <div className="mt-8 grid gap-8 md:grid-cols-12">
        <img src={story.image} alt={story.imageAlt} className="aspect-[4/5] w-full rounded-[12px] object-cover md:col-span-7 md:aspect-auto md:h-[560px]" />
        <div className="flex flex-col justify-between gap-8 md:col-span-5">
          <div>
            <h1 className="font-tight text-4xl font-extrabold leading-[1.02] tracking-[-0.05em] md:text-5xl">{story.title}</h1>
            <p className="mt-4 leading-relaxed text-white/85">{story.hook}</p>
          </div>
          <ul className="space-y-4">
            {story.chapters.slice(0, 4).map((c) =>
            <li key={c.title} className="border-t border-white/25 pt-3 font-tight text-lg font-bold leading-snug">{c.title}</li>
            )}
          </ul>
        </div>
      </div>
    </section>);

}