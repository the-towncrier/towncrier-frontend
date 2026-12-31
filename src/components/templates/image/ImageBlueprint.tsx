import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Image printed in brand blue, with technical callouts around it. */
export function ImageBlueprint({ story }: TemplateProps) {
  return (
    <section className="w-full bg-crier px-6 py-16 text-white md:px-14 md:py-20">
      <div className="relative border border-white/30 p-4 md:p-6">
        <span className="absolute -top-3 left-6 bg-crier px-2 font-mono text-xs text-criersoft">FIG. 01 · {story.short.toUpperCase()}</span>
        <img src={story.image} alt={story.imageAlt} className="h-[420px] w-full object-cover opacity-80 mix-blend-luminosity md:h-[520px]" />
        <div className="mt-4 grid gap-3 font-mono text-xs text-criersoft md:grid-cols-3">
          <p>LOC · {story.coords || story.place}</p>
          <p>DATE · {story.period}</p>
          <p>REF · {story.sources.length} sources</p>
        </div>
      </div>
    </section>);

}