import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { portraitOr } from '../../../utils/placeholderImage';

/** The quote as if it were posted today. Clearly labelled as a reimagining. */
export function QuotePost({ story }: TemplateProps) {
  const q = story.quote;
  return (
    <section className="flex w-full justify-center bg-crierlight px-6 py-16 md:py-20">
      <article className="w-full max-w-xl rounded-[24px] bg-white p-6 text-ink shadow-[0_20px_50px_rgba(31,60,136,0.15)]">
        <div className="flex items-center gap-3">
          <img src={portraitOr(story.people.find((p) => p.name === q.by)?.image)} alt="" className="h-12 w-12 rounded-full object-cover" />
          <div>
            <p className="font-tight font-bold">{q.by}</p>
            <p className="text-sm text-stone">@{q.by.toLowerCase().replace(/[^a-z]/g, '')} · {story.year}</p>
          </div>
        </div>
        <p className="mt-5 text-xl leading-relaxed">{q.text}</p>
        <p className="mt-5 border-t border-hair pt-3 font-mono text-[11px] text-stone">Reimagined as a post · {q.note}</p>
      </article>
    </section>);

}