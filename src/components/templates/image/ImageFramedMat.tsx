import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** A thick blue frame with a white mat, hung on the wall. */
export function ImageFramedMat({ story }: TemplateProps) {
  const p = story.photos[0];
  return (
    <section className="flex w-full flex-col items-center bg-paperwhite px-6 py-16 md:py-20">
      <div className="w-full max-w-3xl border-[16px] border-crier bg-white p-8 shadow-[0_30px_60px_rgba(31,60,136,0.25)] md:p-12">
        <img src={p.src} alt={p.caption} className="aspect-[4/3] w-full object-cover" />
      </div>
      <div className="mt-6 rounded-[4px] bg-white px-5 py-3 text-center shadow-sm">
        <p className="font-tight font-bold text-ink">{p.caption}</p>
        <p className="font-mono text-[11px] text-stone">{story.period}</p>
      </div>
    </section>);

}