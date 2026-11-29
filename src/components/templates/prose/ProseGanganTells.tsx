import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { Gangan } from '../../mascot/Gangan';

/** Gangan tells the story in chat bubbles. For younger readers. */
export function ProseGanganTells({ story }: TemplateProps) {
  return (
    <section className="w-full bg-crierlight px-6 py-16 md:py-20">
      <div className="mx-auto max-w-2xl">
        <div className="flex items-center gap-3"><Gangan mood="happy" size={56} trackCursor={false} label="" /><p className="font-tight font-bold text-ink">Gangan is telling the story…</p></div>
        <ul className="mt-6 space-y-3">
          {story.body.map((p, i) =>
          <li key={i} className="ml-6 rounded-[22px] rounded-tl-[6px] bg-white p-5 text-lg leading-relaxed text-ink shadow-sm">{p}</li>
          )}
        </ul>
      </div>
    </section>);

}