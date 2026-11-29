import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Side by side with a "what changed" column in the middle. */
export function CompareCaptions({ story }: TemplateProps) {
  const c = story.compare;
  const rows = [
  ['When', c.then.year, c.now.year],
  ['What you see', c.then.caption, c.now.caption]];

  return (
    <section className="w-full bg-paperwhite px-6 py-16 text-ink md:px-14 md:py-20">
      <div className="grid gap-4 md:grid-cols-2">
        <img src={c.then.image} alt={c.then.caption} className="h-[300px] w-full rounded-[20px] object-cover" />
        <img src={c.now.image} alt={c.now.caption} className="h-[300px] w-full rounded-[20px] object-cover" />
      </div>
      <table className="mt-8 w-full text-left">
        <thead>
          <tr className="border-b-2 border-ink font-mono text-xs text-stone">
            <th className="py-3 font-normal" />
            <th className="py-3 font-normal">Then</th>
            <th className="py-3 font-normal text-crier">Now</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([k, a, b]) =>
          <tr key={k} className="border-b border-hair">
              <th scope="row" className="py-4 pr-4 text-sm font-normal text-stone">{k}</th>
              <td className="py-4 pr-4 font-tight text-lg font-bold">{a}</td>
              <td className="py-4 font-tight text-lg font-bold text-crier">{b}</td>
            </tr>
          )}
        </tbody>
      </table>
    </section>);

}