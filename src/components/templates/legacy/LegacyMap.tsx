import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { RouteMap } from '../kit/RouteMap';

/** How far the influence spread, drawn over the story's places. */
export function LegacyMap({ story }: TemplateProps) {
  return (
    <section className="grid w-full gap-8 bg-ink px-6 py-16 text-bone md:grid-cols-12 md:px-14 md:py-20">
      <div className="relative rounded-[24px] bg-char p-4 md:col-span-7">
        {[30, 55, 80].map((r) => <span key={r} className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-criersoft/25" style={{ width: `${r}%`, aspectRatio: '1' }} aria-hidden />)}
        <RouteMap places={story.places} line="#9db4f0" dot="#ffd23d" grid="#2c3342" label="#f1f2f4" className="relative h-[360px]" />
      </div>
      <div className="md:col-span-5">
        <h2 className="font-tight text-4xl font-extrabold tracking-[-0.05em]">How far it reached</h2>
        <ul className="mt-6 space-y-4">{story.legacy.map((l) => <li key={l.title}><p className="font-tight font-bold text-tc-sun">{l.title}</p><p className="text-sm text-bone/70">{l.body}</p></li>)}</ul>
      </div>
    </section>);

}