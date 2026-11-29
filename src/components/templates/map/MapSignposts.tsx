import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** A crossroads signpost, one arrow per place. */
export function MapSignposts({ story }: TemplateProps) {
  return (
    <section className="flex w-full flex-col items-center bg-crierlight px-6 py-16 md:py-20">
      <div className="relative flex flex-col items-center">
        {story.places.map((p, i) =>
        <div key={p.name} className={`relative z-10 mb-3 flex items-center ${i % 2 ? 'flex-row-reverse -translate-x-10' : 'translate-x-10'}`}>
            <div className={`bg-crier px-6 py-3 text-white shadow-[0_8px_16px_rgba(0,0,0,0.2)] ${i % 2 ? 'rounded-l-[6px] [clip-path:polygon(14%_0,100%_0,100%_100%,14%_100%,0_50%)] pl-10' : 'rounded-r-[6px] [clip-path:polygon(0_0,86%_0,100%_50%,86%_100%,0_100%)] pr-10'}`}>
              <p className="font-anton text-2xl uppercase leading-none">{p.name}</p>
              <p className="text-[11px] text-criersoft">{p.note}</p>
            </div>
          </div>
        )}
        <span className="absolute bottom-[-60px] top-[-20px] w-4 rounded-full bg-ink" aria-hidden />
      </div>
      <p className="mt-20 font-mono text-[11px] text-ink/70">{story.routeNote}</p>
    </section>);

}