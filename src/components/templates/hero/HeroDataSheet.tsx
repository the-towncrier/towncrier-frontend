import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** A spec-sheet opening: title, then the essentials in a clean two-column table. */
export function HeroDataSheet({ story }: TemplateProps) {
  const rows: [string, string][] = [
  ['Subject', story.short],
  ['Place', story.place],
  ['Period', story.period],
  ['Key year', story.year],
  ['Chapters', String(story.chapters.length)],
  ['Reading time', `${story.readMinutes} min`]];

  return (
    <section className="grid w-full gap-10 bg-canvas px-6 py-14 text-ink md:grid-cols-12 md:px-14 md:py-20">
      <div className="md:col-span-6">
        <h1 className="font-tight text-5xl font-extrabold leading-[1] tracking-[-0.05em] md:text-6xl">{story.title}</h1>
        <p className="mt-6 text-lg leading-relaxed text-ink/75">{story.hook}</p>
        <img src={story.image} alt={story.imageAlt} className="mt-8 aspect-[16/9] w-full rounded-[20px] object-cover" />
      </div>
      <table className="w-full self-start md:col-span-5 md:col-start-8">
        <caption className="mb-3 text-left font-mono text-xs text-crier">Story file</caption>
        <tbody>
          {rows.map(([k, v]) =>
          <tr key={k} className="border-t border-hair">
              <th scope="row" className="py-4 pr-4 text-left text-sm font-normal text-stone">{k}</th>
              <td className="py-4 text-right font-tight font-bold">{v}</td>
            </tr>
          )}
        </tbody>
      </table>
    </section>);

}