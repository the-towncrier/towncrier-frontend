import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** The story's key quote set over the image; the title sits underneath. */
export function HeroQuoteOver({ story }: TemplateProps) {
  return (
    <section className="w-full bg-crier text-white">
      <div className="relative flex min-h-[460px] items-center justify-center overflow-hidden px-6 py-16 md:min-h-[540px]">
        <img src={story.image} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-crierdeep/75" aria-hidden />
        <blockquote className="relative max-w-3xl text-center">
          <p className="font-serif text-4xl italic leading-tight md:text-6xl">“{story.quote.text}”</p>
          <footer className="mt-5 font-mono text-xs text-criersoft">{story.quote.by}</footer>
        </blockquote>
      </div>
      <div className="grid gap-6 px-6 py-10 md:grid-cols-12 md:px-14">
        <h1 className="font-tight text-3xl font-extrabold leading-tight tracking-[-0.04em] md:col-span-7 md:text-4xl">{story.title}</h1>
        <p className="leading-relaxed text-white/85 md:col-span-5">{story.hook}</p>
      </div>
    </section>);

}