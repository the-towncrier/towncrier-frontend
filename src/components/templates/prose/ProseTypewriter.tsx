import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Typed on paper, like a field report from the archive. */
export function ProseTypewriter({ story }: TemplateProps) {
  return (
    <section className="w-full bg-crier px-6 py-16 md:px-14 md:py-20">
      <article className="mx-auto max-w-3xl -rotate-[0.6deg] bg-white p-8 font-mono text-[15px] leading-[1.9] text-ink shadow-[0_30px_60px_rgba(0,0,0,0.3)] md:p-14">
        <div className="flex justify-between border-b border-dashed border-ink/40 pb-4 text-xs">
          <span>FIELD REPORT · {story.place.toUpperCase()}</span>
          <span>{story.period}</span>
        </div>
        <p className="mt-6 text-lg font-bold">RE: {story.title}</p>
        <div className="mt-6 space-y-5">
          {story.body.map((p, i) => <p key={i}>{p}</p>)}
        </div>
        <p className="mt-10 font-marker text-2xl text-crier">— Gangan</p>
      </article>
    </section>);

}