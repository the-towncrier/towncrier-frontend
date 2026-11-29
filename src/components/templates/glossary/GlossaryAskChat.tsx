import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { Gangan } from '../../mascot/Gangan';

/** The reader asks "What's…?" and Gangan answers, chat-style. */
export function GlossaryAskChat({ story }: TemplateProps) {
  return (
    <section className="w-full bg-crierlight px-6 py-16 md:py-20">
      <ul className="mx-auto max-w-2xl space-y-4">
        {story.terms.map((t) =>
        <li key={t.term} className="space-y-2">
            <p className="ml-auto w-fit rounded-[20px] rounded-br-[6px] bg-crier px-5 py-3 text-white">What’s “{t.term}”?</p>
            <div className="flex items-end gap-2">
              <Gangan mood="happy" size={36} trackCursor={false} label="" />
              <p className="max-w-md rounded-[20px] rounded-bl-[6px] bg-white px-5 py-3 text-ink">{t.meaning}</p>
            </div>
          </li>
        )}
      </ul>
    </section>);

}