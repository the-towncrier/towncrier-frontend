import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { Gangan } from '../../mascot/Gangan';

/** Gangan texts you the timeline, one update per event. */
export function TimelineChat({ story }: TemplateProps) {
  return (
    <section className="w-full bg-crierlight px-6 py-16 md:py-20">
      <div className="mx-auto max-w-2xl">
        <div className="flex items-center gap-3 border-b border-criersoft pb-4">
          <Gangan mood="happy" size={48} trackCursor={false} label="" />
          <div><p className="font-tight font-bold text-ink">Gangan</p><p className="text-xs text-stone">live updates from {story.period}</p></div>
        </div>
        <ul className="mt-6 space-y-4">
          {story.timeline.map((e) =>
          <li key={e.year + e.title}>
              <p className="mb-1 text-center font-mono text-[11px] text-stone">{e.year}</p>
              <div className="w-fit max-w-[88%] rounded-[22px] rounded-tl-[6px] bg-white px-5 py-3 text-ink shadow-sm">
                <span className="font-bold">{e.title}.</span> {e.body}
              </div>
            </li>
          )}
        </ul>
      </div>
    </section>);

}