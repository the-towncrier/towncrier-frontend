import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Image pinned on one side while the text scrolls past it. */
export function ProseStickyImage({ story }: TemplateProps) {
  return (
    <section className="grid w-full bg-white text-ink md:grid-cols-2">
      <div className="h-[320px] md:sticky md:top-0 md:h-[640px]">
        <img src={story.image} alt={story.imageAlt} className="h-full w-full object-cover" />
      </div>
      <div className="space-y-8 px-6 py-14 md:px-14 md:py-24">
        <p className="font-mono text-xs text-crier">{story.place} · {story.period}</p>
        {story.body.map((p, i) =>
        <p key={i} className="text-[19px] leading-[1.75] text-ink/85">{p}</p>
        )}
      </div>
    </section>);

}