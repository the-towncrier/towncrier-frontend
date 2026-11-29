import React from 'react';
import { MapPinIcon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';

/** Where the story took the reader: every place, in order, with its note. */
export function EndingPlacesVisited({ story }: TemplateProps) {
  return (
    <section className="w-full bg-canvas px-6 py-16 text-ink md:px-14 md:py-20">
      <div className="grid gap-10 md:grid-cols-12">
        <div className="md:col-span-4">
          <p className="font-mono text-xs text-crier">You travelled to</p>
          <h2 className="mt-2 font-tight text-4xl font-extrabold leading-tight tracking-[-0.05em]">{story.places.length} places in one story</h2>
        </div>
        <ol className="md:col-span-8">
          {story.places.map((p, i) =>
          <li key={p.name} className="grid grid-cols-[48px_1fr] gap-4 border-t border-hair py-5">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-crier text-white"><MapPinIcon className="h-4 w-4" /></span>
              <div>
                <p className="font-tight text-xl font-bold">{p.name}<span className="ml-2 font-mono text-xs font-normal text-stone">Stop {i + 1}</span></p>
                <p className="mt-1 leading-relaxed text-ink/75">{p.note}</p>
              </div>
            </li>
          )}
        </ol>
      </div>
    </section>);

}