import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** An admission ticket to the story, perforated stub and all. */
export function HeroTicket({ story }: TemplateProps) {
  return (
    <section className="flex min-h-[600px] w-full items-center justify-center bg-crierdeep px-6 py-16">
      <div className="flex w-full max-w-5xl flex-col overflow-hidden rounded-[28px] bg-white text-ink shadow-[0_40px_80px_rgba(0,0,0,0.35)] md:flex-row">
        <img src={story.image} alt={story.imageAlt} className="h-[220px] w-full object-cover md:h-auto md:w-[34%]" />
        <div className="flex-1 p-8 md:p-10">
          <p className="font-mono text-xs text-crier">ADMIT ONE · {story.kicker.toUpperCase()}</p>
          <h1 className="mt-3 font-anton text-5xl uppercase leading-[0.9] md:text-7xl">{story.title}</h1>
          <p className="mt-4 max-w-md text-ink/70">{story.hook}</p>
        </div>
        <div className="flex flex-row justify-between gap-4 border-t-2 border-dashed border-ink/30 p-6 font-mono text-xs md:w-[180px] md:flex-col md:border-l-2 md:border-t-0">
          <p>PLACE<br /><span className="font-tight text-base font-bold">{story.place}</span></p>
          <p>DATE<br /><span className="font-tight text-base font-bold">{story.period}</span></p>
          <p>RUNTIME<br /><span className="font-tight text-base font-bold">{story.readMinutes} min</span></p>
        </div>
      </div>
    </section>);

}