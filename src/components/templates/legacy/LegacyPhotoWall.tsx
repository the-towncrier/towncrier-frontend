import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Each legacy over a photo tile. */
export function LegacyPhotoWall({ story }: TemplateProps) {
  return (
    <section className="w-full bg-ink px-6 py-16 md:px-14 md:py-20">
      <ul className="grid gap-3 md:grid-cols-[repeat(auto-fit,minmax(260px,1fr))]">
        {story.legacy.map((l, i) =>
        <li key={l.title} className="relative h-[340px] overflow-hidden rounded-[22px]">
            <img src={story.photos[i % story.photos.length].src} alt="" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-crierdeep/60" />
            <div className="relative flex h-full flex-col justify-end p-6 text-white">
              <p className="font-mono text-xs text-tc-sun">{l.when}</p>
              <p className="font-tight text-2xl font-bold">{l.title}</p>
              <p className="mt-1 text-sm text-white/80">{l.body}</p>
            </div>
          </li>
        )}
      </ul>
    </section>);

}