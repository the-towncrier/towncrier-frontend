import React from 'react';
import { BookOpenIcon, HeadphonesIcon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';

/** Summary and a choice: read it, or let Gangan tell it. */
export function IntroReadOrListen({ story }: TemplateProps) {
  return (
    <section className="w-full bg-white px-6 py-16 text-ink md:px-14 md:py-20">
      <p className="max-w-3xl text-xl leading-relaxed">{story.summary}</p>
      <div className="mt-8 grid gap-3 sm:grid-cols-2 md:max-w-2xl">
        <a href="#" className="flex items-center gap-4 rounded-[22px] bg-crier p-5 text-white transition-colors duration-150 hover:bg-crierdeep">
          <BookOpenIcon className="h-7 w-7" />
          <span><span className="block font-tight text-lg font-bold">Read it</span><span className="text-sm text-criersoft">{story.readMinutes} minutes</span></span>
        </a>
        <a href="#" className="flex items-center gap-4 rounded-[22px] bg-crierlight p-5 text-ink transition-colors duration-150 hover:bg-criersoft">
          <HeadphonesIcon className="h-7 w-7" />
          <span><span className="block font-tight text-lg font-bold">Listen to Gangan</span><span className="text-sm text-ink/70">{story.media.length}</span></span>
        </a>
      </div>
    </section>);

}