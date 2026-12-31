import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { ACCENTS } from '../../../utils/storyAccent';

/** Dotted-leader ledger of facts before the chapter starts. Precise, documentary. */
export function ChapterLedger({ story }: TemplateProps) {
  const a = ACCENTS[story.accent];
  const ch = story.chapters[1] ?? story.chapters[0];
  const rows: [string, string][] = [
  ['Chapter', `02 of 0${story.chapters.length}`],
  ['Place', story.place],
  ['Coordinates', story.coords],
  ['Period', story.period]];

  return (
    <section className="grid w-full gap-12 bg-bone px-6 py-16 text-ink md:grid-cols-12 md:px-14 md:py-20">
      <dl className="font-mono text-sm md:col-span-5">
        {rows.filter(([, v]) => v).map(([k, v]) =>
        <div key={k} className="flex items-baseline gap-2 py-2">
            <dt className="text-stone">{k}</dt>
            <span className="flex-1 border-b border-dotted border-ink/30" />
            <dd>{v}</dd>
          </div>
        )}
      </dl>
      <div className="md:col-span-7">
        <h2 className="font-anton text-6xl uppercase leading-[0.88] md:text-8xl">{ch.title}</h2>
        <p className={`mt-6 max-w-lg border-l-4 pl-5 text-lg leading-relaxed text-stone ${a.border}`}>{ch.body}</p>
      </div>
    </section>);

}