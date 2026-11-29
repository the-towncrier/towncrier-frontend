import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { RouteMap } from '../kit/RouteMap';

/** The route drawn straight over the story's main image. */
export function MapOverImage({ story }: TemplateProps) {
  return (
    <section className="relative w-full overflow-hidden bg-ink">
      <img src={story.image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-45" />
      <div className="relative px-6 py-14 md:px-14">
        <h2 className="font-anton text-6xl uppercase leading-none text-white md:text-8xl">Where it happened</h2>
        <RouteMap places={story.places} line="#ffd23d" dot="#ffd23d" grid="rgba(255,255,255,0.25)" label="#ffffff" className="mt-8 h-[420px]" />
        <p className="mt-4 font-mono text-[11px] text-white/60">{story.routeNote}</p>
      </div>
    </section>);

}