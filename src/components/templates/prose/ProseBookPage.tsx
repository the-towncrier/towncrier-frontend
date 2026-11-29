import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** A printed book page: cream paper, justified serif, running head and folio. */
export function ProseBookPage({ story }: TemplateProps) {
  return (
    <section className="w-full bg-crierdeep px-6 py-16 md:py-20">
      <article className="mx-auto max-w-2xl bg-white px-8 py-10 text-ink shadow-[0_30px_60px_rgba(0,0,0,0.35)] md:px-14 md:py-14">
        <p className="text-center font-serif text-sm italic text-ink/60">{story.short}</p>
        <div className="mt-8 space-y-4 text-justify font-serif text-[19px] leading-[1.7] [hyphens:auto]">
          {story.body.map((p, i) => <p key={i} className={i ? 'indent-8' : ''}>{p}</p>)}
        </div>
        <p className="mt-10 text-center font-mono text-xs text-ink/50">{story.readMinutes * 3}</p>
      </article>
    </section>);

}