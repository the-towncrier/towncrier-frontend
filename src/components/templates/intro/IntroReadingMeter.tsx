import React from 'react';
import { BookOpenIcon, ClockIcon, Gamepad2Icon, UsersIcon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';

/** What's inside before you commit: time, chapters, cast, games. */
export function IntroReadingMeter({ story }: TemplateProps) {
  const items = [
  { Icon: ClockIcon, v: `${story.readMinutes} min`, l: 'to read' },
  { Icon: BookOpenIcon, v: story.chapters.length, l: 'chapters' },
  { Icon: UsersIcon, v: story.people.length, l: 'people' },
  { Icon: Gamepad2Icon, v: story.quiz.length, l: 'quiz questions' }];

  return (
    <section className="w-full bg-paperwhite px-6 py-16 text-ink md:px-14 md:py-20">
      <p className="max-w-3xl font-tight text-3xl font-bold leading-snug tracking-[-0.03em]">{story.summary}</p>
      <ul className="mt-10 grid grid-cols-2 border-t border-ink md:grid-cols-4">
        {items.map(({ Icon, v, l }) =>
        <li key={l} className="flex items-center gap-3 border-b border-hair py-5 md:border-b-0">
            <Icon className="h-5 w-5 text-crier" />
            <span><span className="block font-anton text-3xl leading-none">{v}</span><span className="text-sm text-stone">{l}</span></span>
          </li>
        )}
      </ul>
    </section>);

}