import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { RouteMap } from '../kit/RouteMap';

/** Numbers pinned beside the places in the story. */
export function StatsOnMap({ story }: TemplateProps) {
  return (
    <section className="w-full bg-crier px-6 py-16 md:px-14 md:py-20">
      <div className="relative h-[460px] rounded-[24px] bg-crierdeep">
        <RouteMap places={story.places} showLabels={false} line="#9db4f0" dot="#ffd23d" grid="#2a4aa0" className="absolute inset-4" />
        {story.stats.slice(0, story.places.length).map((s, i) => {
          const p = story.places[i];
          return (
            <div key={s.label} className="absolute max-w-[180px] -translate-x-1/2 -translate-y-[calc(100%+14px)] rounded-[14px] bg-white p-3 text-ink shadow-lg" style={{ left: `calc(16px + ${p.x}% * 0.95)`, top: `calc(16px + ${p.y}% * 0.93)` }}>
              <p className="font-anton text-2xl leading-none text-crier">{s.value}</p>
              <p className="mt-1 text-[11px] leading-tight">{s.label}</p>
            </div>);

        })}
      </div>
      <p className="mt-3 font-mono text-[11px] text-criersoft">{story.routeNote}</p>
    </section>);

}