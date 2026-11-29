import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** The image in a circle at the centre of brand ripples. */
export function HeroCircle({ story }: TemplateProps) {
  return (
    <section className="relative grid min-h-[640px] w-full items-center gap-10 overflow-hidden bg-crier px-6 py-16 text-white md:grid-cols-2 md:px-14">
      <div className="relative order-2 mx-auto aspect-square w-full max-w-[460px] md:order-1">
        {[100, 82, 64].map((s) =>
        <span key={s} className="absolute rounded-full border border-white/25" style={{ inset: `${(100 - s) / 2}%` }} aria-hidden />
        )}
        <img src={story.image} alt={story.imageAlt} className="absolute inset-[22%] h-[56%] w-[56%] rounded-full object-cover" />
      </div>
      <div className="order-1 md:order-2">
        <p className="font-mono text-xs text-criersoft">{story.kicker}</p>
        <h1 className="mt-4 font-tight text-5xl font-extrabold leading-[0.95] tracking-[-0.05em] md:text-7xl">{story.title}</h1>
        <p className="mt-6 max-w-md text-lg text-white/80">{story.hook}</p>
      </div>
    </section>);

}