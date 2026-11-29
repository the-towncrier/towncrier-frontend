import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** A gallery wall: framed works at eye level, numbered wall labels. */
export function GalleryExhibition({ story }: TemplateProps) {
  return (
    <section className="w-full overflow-x-auto bg-paperwhite px-6 py-16 md:px-14 md:py-20">
      <ul className="flex min-w-max items-end gap-12">
        {story.photos.map((p, i) =>
        <li key={p.src} className="flex flex-col items-start">
            <div className="border-[10px] border-ink bg-white p-4 shadow-[0_20px_40px_rgba(15,19,28,0.2)]">
              <img src={p.src} alt={p.caption} className="object-cover" style={{ width: 220 + i % 3 * 40, height: 260 - i % 2 * 60 }} />
            </div>
            <div className="mt-5 w-48 border-l-2 border-crier pl-3">
              <p className="font-mono text-[10px] text-crier">No. {i + 1}</p>
              <p className="text-xs text-ink">{p.caption}</p>
            </div>
          </li>
        )}
      </ul>
    </section>);

}