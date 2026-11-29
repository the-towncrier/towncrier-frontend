import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { ACCENTS } from '../../../utils/storyAccent';
import { portraitOr } from '../../../utils/placeholderImage';

/** Each person introduced by one line in a speech bubble. Labelled as summaries, not quotes. */
export function PeopleVoices({ story }: TemplateProps) {
  const a = ACCENTS[story.accent];
  return (
    <section className={`w-full px-6 py-16 md:px-14 md:py-20 ${a.bg}`}>
      <ul className="grid gap-x-8 gap-y-10 md:grid-cols-2">
        {story.people.map((p) =>
        <li key={p.name}>
            <p className="rounded-[28px] rounded-bl-[6px] bg-white p-6 font-tight text-xl font-semibold leading-snug tracking-tight text-ink">{p.line}</p>
            <div className="mt-4 flex items-center gap-3">
              <img src={portraitOr(p.image)} alt="" className="h-11 w-11 rounded-full object-cover" />
              <span className={a.on}>
                <span className="block font-tight font-bold leading-tight">{p.name}</span>
                <span className="block text-xs opacity-75">{p.role}</span>
              </span>
            </div>
          </li>
        )}
      </ul>
      <p className={`mt-10 font-mono text-[11px] opacity-70 ${a.on}`}>Lines are Towncrier summaries, not direct quotes.</p>
    </section>);

}