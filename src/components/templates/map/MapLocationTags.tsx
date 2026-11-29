import React from 'react';
import { MapPinIcon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';

/** Photos with location tags, like a travel feed. */
export function MapLocationTags({ story }: TemplateProps) {
  return (
    <section className="w-full bg-crierlight px-6 py-16 md:px-14 md:py-20">
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {story.places.map((p, i) =>
        <li key={p.name} className="overflow-hidden rounded-[22px] bg-white">
            <div className="relative">
              <img src={story.photos[i % story.photos.length].src} alt="" className="aspect-square w-full object-cover" />
              <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-ink/80 px-3 py-1 text-xs font-semibold text-white"><MapPinIcon className="h-3 w-3" />{p.name}</span>
            </div>
            <p className="p-4 text-sm text-ink">{p.note}</p>
          </li>
        )}
      </ul>
    </section>);

}