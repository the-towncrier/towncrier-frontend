import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { ACCENTS } from '../../../utils/storyAccent';

/** Figures pinned onto the photo like annotations. */
export function StatsOnImage({ story }: TemplateProps) {
  const a = ACCENTS[story.accent];
  const spots = ['left-[6%] top-[10%]', 'right-[6%] top-[22%]', 'left-[10%] bottom-[14%]', 'right-[8%] bottom-[8%]'];
  return (
    <section className="relative h-[620px] w-full overflow-hidden bg-ink">
      <img src={(story.gallery[0] ?? story.image)} alt={story.imageAlt} className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-ink/30" />
      {story.stats.map((s, i) =>
      <div key={s.label} className={`absolute max-w-[240px] bg-white p-4 text-ink shadow-[0_16px_40px_rgba(0,0,0,0.3)] ${spots[i % spots.length]}`}>
          <p className={`font-anton text-4xl leading-none ${a.onLight}`}>{s.value}</p>
          <p className="mt-2 text-sm leading-snug">{s.label}</p>
        </div>
      )}
    </section>);

}