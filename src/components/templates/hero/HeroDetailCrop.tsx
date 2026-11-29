import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** The whole image beside a magnified detail of it: look closer. */
export function HeroDetailCrop({ story }: TemplateProps) {
  return (
    <section className="w-full bg-canvas px-6 py-14 text-ink md:px-14 md:py-20">
      <div className="grid gap-4 md:grid-cols-12">
        <img src={story.image} alt={story.imageAlt} className="aspect-[4/3] w-full rounded-[24px] object-cover md:col-span-8" />
        <div className="grid gap-4 md:col-span-4">
          <div className="aspect-square overflow-hidden rounded-[24px] md:aspect-auto">
            <img src={story.image} alt="" className="h-full w-full scale-[2.2] object-cover" style={{ objectPosition: '40% 40%' }} />
          </div>
          <p className="font-mono text-xs text-crier">Detail · {story.imageAlt}</p>
        </div>
      </div>
      <div className="mt-10 grid gap-6 md:grid-cols-12">
        <h1 className="font-tight text-4xl font-extrabold leading-[1.02] tracking-[-0.05em] md:col-span-7 md:text-6xl">{story.title}</h1>
        <p className="text-lg leading-relaxed text-ink/75 md:col-span-4 md:col-start-9">{story.hook}</p>
      </div>
    </section>);

}