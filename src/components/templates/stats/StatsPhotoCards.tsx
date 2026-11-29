import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Each number over a photo from the story. */
export function StatsPhotoCards({ story }: TemplateProps) {
  return (
    <section className="w-full bg-white px-6 py-16 md:px-14 md:py-20">
      <ul className="grid gap-4 md:grid-cols-[repeat(auto-fit,minmax(240px,1fr))]">
        {story.stats.map((s, i) =>
        <li key={s.label} className="relative h-[320px] overflow-hidden rounded-[24px]">
            <img src={story.photos[i % story.photos.length].src} alt="" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-crier/70" />
            <div className="relative flex h-full flex-col justify-end p-6 text-white">
              <p className="font-anton text-6xl leading-none">{s.value}</p>
              <p className="mt-2">{s.label}</p>
            </div>
          </li>
        )}
      </ul>
    </section>);

}