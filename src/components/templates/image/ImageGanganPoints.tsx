import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { Gangan } from '../../mascot/Gangan';

/** Gangan stands beside the image and explains it. */
export function ImageGanganPoints({ story }: TemplateProps) {
  const p = story.photos[0];
  return (
    <section className="w-full bg-crierlight px-6 py-16 md:px-14 md:py-20">
      <img src={p.src} alt={p.caption} className="h-[460px] w-full rounded-[28px] object-cover" />
      <div className="-mt-12 flex items-end gap-3 pl-4 md:pl-10">
        <Gangan mood="curious" size={110} trackCursor={false} label="" />
        <p className="mb-4 max-w-md rounded-[22px] rounded-bl-[6px] bg-white p-5 font-tight text-lg font-semibold text-ink shadow-sm">Look closely: {p.caption.charAt(0).toLowerCase() + p.caption.slice(1)}</p>
      </div>
    </section>);

}