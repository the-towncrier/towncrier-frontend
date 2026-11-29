import React from 'react';
import { MapPinIcon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';

/** Where to see the legacy today: places you can visit. */
export function LegacyVisit({ story }: TemplateProps) {
  return (
    <section className="w-full bg-white px-6 py-16 text-ink md:px-14 md:py-20">
      <h2 className="font-tight text-4xl font-extrabold tracking-[-0.05em]">See it for yourself</h2>
      <ul className="mt-8 grid gap-4 md:grid-cols-[repeat(auto-fit,minmax(240px,1fr))]">
        {story.places.slice(0, 4).map((p, i) =>
        <li key={p.name} className="flex flex-col overflow-hidden rounded-[22px] bg-crierlight">
            <img src={story.photos[i % story.photos.length].src} alt="" className="h-[150px] w-full object-cover" />
            <div className="flex flex-1 flex-col p-5">
              <p className="inline-flex items-center gap-1.5 font-tight text-lg font-bold"><MapPinIcon className="h-4 w-4 text-crier" />{p.name}</p>
              <p className="mt-1 text-sm text-stone">{p.note}</p>
            </div>
          </li>
        )}
      </ul>
      <p className="mt-4 font-mono text-[11px] text-stone">Check opening times and access before travelling.</p>
    </section>);

}