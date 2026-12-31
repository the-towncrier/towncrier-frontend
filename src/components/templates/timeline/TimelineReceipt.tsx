import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** History, itemised like a till receipt. Cheeky and very scannable. */
export function TimelineReceipt({ story }: TemplateProps) {
  return (
    <section className="w-full bg-ash px-6 py-16 md:py-20">
      <div className="mx-auto max-w-md bg-white px-8 py-10 font-mono text-ink shadow-[0_30px_60px_rgba(0,0,0,0.35)]">
        <p className="text-center font-tight text-2xl font-extrabold tracking-[-0.05em]">towncrier</p>
        <p className="mt-1 text-center text-xs text-stone">{[story.place, story.coords].filter(Boolean).join(' · ')}</p>
        <p className="mt-6 border-y border-dashed border-ink/40 py-2 text-center text-xs">ORDER: {story.title.toUpperCase()}</p>
        <ul className="mt-4 space-y-4 text-sm">
          {story.timeline.map((e) =>
          <li key={e.year + e.title}>
              <div className="flex justify-between gap-4 font-semibold">
                <span>{e.title}</span>
                <span>{e.year}</span>
              </div>
              <p className="mt-0.5 text-xs leading-snug text-stone">{e.body}</p>
            </li>
          )}
        </ul>
        <div className="mt-6 flex justify-between border-t border-dashed border-ink/40 pt-4 text-base font-bold">
          <span>TOTAL</span>
          <span>{story.period}</span>
        </div>
        <p className="mt-6 text-center text-xs text-stone">Thank you for reading. No refunds on history.</p>
      </div>
    </section>);

}