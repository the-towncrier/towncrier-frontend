import React, { useState } from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { RouteMap } from '../kit/RouteMap';

/** Map on one side, an index of stops on the other; they highlight together. */
export function MapPinList({ story }: TemplateProps) {
  const [active, setActive] = useState(0);
  return (
    <section className="grid w-full gap-10 bg-white px-6 py-16 text-ink md:grid-cols-12 md:px-14 md:py-20">
      <ol className="md:col-span-4">
        {story.places.map((p, i) =>
        <li key={p.name}>
            <button type="button" onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)} onClick={() => setActive(i)} className={`flex w-full items-baseline gap-4 border-b border-hair py-4 text-left transition-colors duration-150 ${i === active ? 'text-crier' : 'text-ink/50 hover:text-ink'}`}>
              <span className="font-mono text-xs">{String(i + 1).padStart(2, '0')}</span>
              <span>
                <span className="block font-tight text-2xl font-bold tracking-tight">{p.name}</span>
                {i === active && <span className="block text-sm text-stone">{p.note}</span>}
              </span>
            </button>
          </li>
        )}
      </ol>
      <div className="rounded-[28px] bg-crierlight p-4 md:col-span-8">
        <RouteMap places={story.places} active={active} onPick={setActive} className="h-[380px] md:h-[440px]" />
      </div>
    </section>);

}