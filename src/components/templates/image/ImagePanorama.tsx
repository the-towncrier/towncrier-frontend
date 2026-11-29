import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** A wide strip you scroll sideways, like standing in the scene. */
export function ImagePanorama({ story }: TemplateProps) {
  const p = story.photos?.[1] ?? story.photos?.[0] ?? { src: story.image, caption: story.title };
  return (
    <section className="w-full bg-white py-16 text-ink md:py-20">
      <div className="flex items-end justify-between px-6 md:px-14">
        <h2 className="font-tight text-3xl font-extrabold tracking-[-0.04em] md:text-4xl">Stand in the scene</h2>
        <p className="font-mono text-xs text-stone">Scroll sideways →</p>
      </div>
      <div className="mt-6 overflow-x-auto">
        <img src={p.src} alt={p.caption} className="h-[440px] w-[2200px] max-w-none object-cover" />
      </div>
      <p className="mt-3 px-6 text-sm text-stone md:px-14">{p.caption}</p>
    </section>);

}