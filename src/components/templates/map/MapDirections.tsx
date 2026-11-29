import React from 'react';
import { ArrowUpIcon, CornerUpLeftIcon, CornerUpRightIcon, FlagIcon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';

/** Turn-by-turn directions, as if you were walking the route. */
export function MapDirections({ story }: TemplateProps) {
  const pl = story.places;
  const icon = (i: number) => {
    if (i === pl.length - 1) return FlagIcon;
    if (i === 0) return ArrowUpIcon;
    return pl[i + 1].x < pl[i].x ? CornerUpLeftIcon : CornerUpRightIcon;
  };
  return (
    <section className="w-full bg-white px-6 py-16 text-ink md:py-20">
      <div className="mx-auto max-w-2xl overflow-hidden rounded-[24px] border border-hair">
        <p className="bg-crier px-6 py-4 font-tight font-bold text-white">{pl[0]?.name} → {pl[pl.length - 1]?.name}</p>
        <ol className="divide-y divide-hair">
          {pl.map((p, i) => {
            const Icon = icon(i);
            return (
              <li key={p.name} className="flex items-start gap-4 px-6 py-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-crierlight text-crier"><Icon className="h-5 w-5" /></span>
                <span><span className="block font-tight font-bold">{i === 0 ? `Start at ${p.name}` : i === pl.length - 1 ? `Arrive at ${p.name}` : `Continue to ${p.name}`}</span><span className="text-sm text-stone">{p.note}</span></span>
              </li>);

          })}
        </ol>
      </div>
    </section>);

}