import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** The image with a stat stamped over it. */
export function ImageBigNumber({ story }: TemplateProps) {
  const p = story.photos[0];
  const s = story.stats[0];
  return (
    <figure className="relative h-[560px] w-full overflow-hidden">
      <img src={p.src} alt={p.caption} className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-crierdeep/45" />
      <div className="relative flex h-full flex-col justify-end p-6 text-white md:p-14">
        <p className="font-anton text-8xl leading-none md:text-[160px]">{s?.value}</p>
        <p className="mt-2 max-w-md text-lg">{s?.label}</p>
        <figcaption className="mt-6 font-mono text-[11px] text-criersoft">{p.caption}</figcaption>
      </div>
    </figure>);

}