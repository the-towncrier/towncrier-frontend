import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Title above a sideways-scrolling row of captioned photos. */
export function HeroPhotoScroller({ story }: TemplateProps) {
  return (
    <section className="w-full bg-crier py-14 text-white md:py-20">
      <div className="px-6 md:px-14">
        <p className="font-mono text-xs text-criersoft">{story.kicker}</p>
        <h1 className="mt-4 max-w-4xl font-tight text-5xl font-extrabold leading-[1] tracking-[-0.05em] md:text-7xl">{story.title}</h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/85">{story.hook}</p>
      </div>
      <ul className="mt-10 flex snap-x gap-4 overflow-x-auto px-6 pb-2 md:px-14" aria-label="Photos">
        {story.photos.map((p, i) =>
        <li key={p.src + i} className="w-[260px] shrink-0 snap-start md:w-[340px]">
            <img src={p.src} alt={p.caption} className="aspect-[4/5] w-full rounded-[20px] object-cover" />
            <p className="mt-3 text-sm text-criersoft">{p.caption}</p>
          </li>
        )}
      </ul>
    </section>);

}