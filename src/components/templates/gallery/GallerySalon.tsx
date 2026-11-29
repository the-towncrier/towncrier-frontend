import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** A gallery wall: framed works hung salon-style with museum labels. */
export function GallerySalon({ story }: TemplateProps) {
  const frames = [
  'col-span-2 row-span-2',
  'col-span-1 row-span-1',
  'col-span-1 row-span-2',
  'col-span-1 row-span-1',
  'col-span-2 row-span-1',
  'col-span-1 row-span-1'];

  return (
    <section className="w-full bg-crierlight px-6 py-16 md:px-14 md:py-20">
      <div className="grid auto-rows-[150px] grid-cols-3 gap-6 md:auto-rows-[170px] md:grid-cols-5">
        {story.photos.map((p, i) =>
        <figure key={p.src} className={`flex flex-col ${frames[i % frames.length]}`}>
            <div className="min-h-0 flex-1 border-[10px] border-ink bg-white p-3 shadow-[0_14px_30px_rgba(31,60,136,0.25)]">
              <img src={p.src} alt={p.caption} className="h-full w-full object-cover" />
            </div>
            <figcaption className="mt-2 w-fit bg-white px-2 py-1 font-mono text-[10px] text-ink">
              {String(i + 1).padStart(2, '0')} · {p.caption}
            </figcaption>
          </figure>
        )}
        <div className="col-span-1 hidden items-end p-2 md:flex">
          <p className="font-serif text-2xl italic leading-tight text-crier">Room 3: {story.short}</p>
        </div>
      </div>
    </section>);

}