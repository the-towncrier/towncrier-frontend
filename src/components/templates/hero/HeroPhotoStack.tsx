import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Three photos stacked with a slight offset, like prints on a desk. */
export function HeroPhotoStack({ story }: TemplateProps) {
  const pics = story.photos.slice(0, 3);
  return (
    <section className="grid w-full items-center gap-12 bg-crierlight px-6 py-16 text-ink md:grid-cols-2 md:px-14 md:py-20">
      <div>
        <p className="font-mono text-xs text-crier">{story.kicker}</p>
        <h1 className="mt-4 font-tight text-5xl font-extrabold leading-[1] tracking-[-0.05em] md:text-6xl">{story.title}</h1>
        <p className="mt-6 max-w-lg text-lg leading-relaxed text-ink/75">{story.hook}</p>
      </div>
      <div className="relative mx-auto h-[380px] w-full max-w-[420px]">
        {pics.map((p, i) =>
        <img
          key={p.src + i}
          src={p.src}
          alt={i === pics.length - 1 ? p.caption : ''}
          className="absolute inset-x-8 top-6 h-[300px] w-[calc(100%-4rem)] rounded-[16px] border-[6px] border-white object-cover shadow-[0_20px_40px_rgba(31,60,136,0.2)]"
          style={{ transform: `rotate(${(i - 1) * 5}deg) translate(${(i - 1) * 18}px, ${i * 8}px)` }} />

        )}
      </div>
    </section>);

}