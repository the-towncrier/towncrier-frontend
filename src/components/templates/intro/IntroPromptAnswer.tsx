import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { Gangan } from '../../mascot/Gangan';

/** The reader's AI Studio question, then Gangan's short answer, as a chat. */
export function IntroPromptAnswer({ story }: TemplateProps) {
  return (
    <section className="w-full bg-ink px-6 py-16 text-bone md:px-14 md:py-20">
      <div className="mx-auto max-w-3xl space-y-5">
        <div className="ml-auto w-fit max-w-[85%] rounded-[28px] rounded-br-[6px] bg-crier px-6 py-4 font-tight text-xl font-bold text-white">{story.prompt}</div>
        <div className="flex items-end gap-3">
          <Gangan mood="excited" size={56} trackCursor={false} label="" />
          <div className="max-w-[85%] rounded-[28px] rounded-bl-[6px] bg-char px-6 py-5">
            <p className="text-lg leading-relaxed">{story.hook}</p>
            <p className="mt-3 text-bone/60">{story.summary}</p>
          </div>
        </div>
        <p className="text-center font-mono text-xs text-bone/40">Your story is below · {story.readMinutes} min</p>
      </div>
    </section>);

}