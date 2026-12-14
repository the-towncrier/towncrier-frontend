import React from 'react';
import { ArrowDownIcon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';

/** Image strip plus summary and one clear "start" action. */
export function IntroStartReading({ story }: TemplateProps) {
  return (
    <section className="grid w-full md:grid-cols-[1fr_1.2fr]">
      <img src={(story.gallery[1] ?? story.image)} alt="" className="h-[300px] w-full object-cover md:h-full" />
      <div className="flex flex-col justify-center bg-paperwhite px-6 py-14 text-ink md:px-14">
        <p className="font-mono text-xs text-crier">{story.kicker}</p>
        <p className="mt-4 font-tight text-3xl font-extrabold leading-tight tracking-[-0.04em] md:text-5xl">{story.summary}</p>
        <a href="#" className="mt-10 inline-flex h-14 w-fit items-center gap-3 rounded-full bg-crier px-7 font-tight font-bold text-white transition-transform duration-150 active:scale-[0.97]">
          Start the story <ArrowDownIcon className="h-5 w-5" />
        </a>
        <p className="mt-3 font-mono text-xs text-stone">{story.chapters.length} chapters · {story.readMinutes} min</p>
      </div>
    </section>);

}