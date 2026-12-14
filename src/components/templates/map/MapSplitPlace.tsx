import React, { useState } from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { RouteMap } from '../kit/RouteMap';

/** Tap a stop on the map; the photo panel answers. */
export function MapSplitPlace({ story }: TemplateProps) {
  const [i, setI] = useState(Math.min(3, story.places.length - 1));
  const p = story.places[i];
  return (
    <section className="grid w-full md:min-h-[540px] md:grid-cols-2">
      <div className="bg-paperwhite p-6 md:p-10">
        <p className="font-mono text-xs text-stone">Tap a stop</p>
        <RouteMap places={story.places} active={i} onPick={setI} className="mt-4 h-[380px] md:h-[440px]" />
      </div>
      <div className="relative min-h-[360px] bg-crier text-white">
        <img src={story.photos[i % story.photos.length].src} alt="" className="absolute inset-0 h-full w-full object-cover opacity-60 mix-blend-luminosity" />
        <div className="relative flex h-full flex-col justify-end p-8 md:p-12">
          <p className="font-mono text-xs text-criersoft">Stop {String(i + 1).padStart(2, '0')}</p>
          <p className="mt-2 font-anton text-7xl uppercase leading-none md:text-8xl">{p.name}</p>
          <p className="mt-3 max-w-sm text-lg">{p.note}</p>
        </div>
      </div>
    </section>);

}