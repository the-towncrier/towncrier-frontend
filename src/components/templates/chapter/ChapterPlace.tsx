import React from 'react';
import { MapPinIcon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';
import { RouteMap } from '../kit/RouteMap';

/** Chapter opener anchored to where it happens, with the stop lit on a map. */
export function ChapterPlace({ story }: TemplateProps) {
  const i = Math.min(1, story.chapters.length - 1);
  const ch = story.chapters[i];
  const pi = Math.min(i, story.places.length - 1);
  const place = story.places[pi];
  return (
    <section className="grid w-full items-center gap-8 bg-white px-6 py-16 text-ink md:grid-cols-12 md:px-14 md:py-20">
      <div className="md:col-span-7">
        <p className="inline-flex items-center gap-2 rounded-full bg-crierlight px-4 py-1.5 font-mono text-xs text-crier"><MapPinIcon className="h-3.5 w-3.5" /> {place?.name ?? story.place}</p>
        <h2 className="mt-4 font-tight text-5xl font-extrabold tracking-[-0.05em] md:text-6xl">{ch.title}</h2>
        <p className="mt-4 text-lg text-stone">{ch.body}</p>
      </div>
      <div className="rounded-[24px] bg-crier p-4 md:col-span-5">
        <RouteMap places={story.places} active={pi} line="#9db4f0" dot="#ffd23d" grid="#4a64ab" label="#ffffff" className="h-[260px]" />
      </div>
    </section>);

}