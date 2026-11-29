import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { ACCENTS } from '../../../utils/storyAccent';

/** The figures woven into one big readable paragraph. */
export function StatsSentence({ story }: TemplateProps) {
  const a = ACCENTS[story.accent];
  return (
    <section className="w-full bg-white px-6 py-16 text-ink md:px-14 md:py-24">
      <p className="max-w-5xl font-tight text-3xl font-semibold leading-[1.35] tracking-[-0.03em] text-ink/45 md:text-5xl">
        {story.stats.map((s, i) =>
        <React.Fragment key={s.label}>
            <span className={`rounded-lg px-2 font-extrabold ${a.bg} ${a.on}`}>{s.value}</span> <span>{s.label}</span>
            {i < story.stats.length - 1 ? '. ' : '.'}
          </React.Fragment>
        )}
      </p>
    </section>);

}