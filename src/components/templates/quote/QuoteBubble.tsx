import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { portraitOr } from '../../../utils/placeholderImage';

/** A comic speech bubble from the speaker. */
export function QuoteBubble({ story }: TemplateProps) {
  const q = story.quote;
  const portrait = portraitOr(story.people.find((p) => p.name === q.by)?.image);
  return (
    <section className="w-full bg-crier px-6 py-16 md:px-14 md:py-20">
      <div className="mx-auto max-w-4xl">
        <div className="relative rounded-[40px] bg-white p-8 md:p-12">
          <p className="font-tight text-2xl font-bold leading-snug text-ink md:text-4xl">{q.text}</p>
          <span className="absolute -bottom-[22px] left-16 h-11 w-11 rotate-45 bg-white" aria-hidden />
        </div>
        <div className="ml-8 mt-10 flex items-center gap-3 text-white">
          <img src={portrait} alt="" className="h-14 w-14 rounded-full border-4 border-white object-cover" />
          <p><span className="font-tight text-lg font-bold">{q.by}</span><br /><span className="font-mono text-xs text-criersoft">{q.note}</span></p>
        </div>
      </div>
    </section>);

}