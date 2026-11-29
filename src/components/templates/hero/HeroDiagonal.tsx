import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** The image cut on a diagonal, blue panel and title on the other side. */
export function HeroDiagonal({ story }: TemplateProps) {
  return (
    <section className="relative grid w-full overflow-hidden bg-crier text-white md:min-h-[600px] md:grid-cols-2">
      <div className="relative z-10 flex flex-col justify-center px-6 py-14 md:px-14">
        <p className="font-mono text-xs text-criersoft">{story.kicker}</p>
        <h1 className="mt-4 font-tight text-5xl font-extrabold leading-[1] tracking-[-0.05em] md:text-7xl">{story.title}</h1>
        <p className="mt-6 max-w-md text-lg leading-relaxed text-white/85">{story.hook}</p>
      </div>
      <img src={story.image} alt={story.imageAlt} className="h-[360px] w-full object-cover md:absolute md:right-0 md:top-0 md:h-full md:w-[58%] md:[clip-path:polygon(22%_0,100%_0,100%_100%,0_100%)]" />
    </section>);

}