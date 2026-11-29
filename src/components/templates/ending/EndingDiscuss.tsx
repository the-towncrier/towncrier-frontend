import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Discussion prompts for classrooms, book clubs and dinner tables. */
export function EndingDiscuss({ story }: TemplateProps) {
  const prompts = [
  `Why do you think ${story.short} is still talked about today?`,
  `If you could ask ${story.people[0]?.name ?? 'someone in this story'} one question, what would it be?`,
  `Which moment in ${story.period} surprised you most, and why?`,
  `What would have changed if this had never happened?`];

  return (
    <section className="w-full bg-paperwhite px-6 py-16 text-ink md:px-14 md:py-20">
      <div className="grid gap-10 md:grid-cols-12">
        <div className="md:col-span-4">
          <h2 className="font-tight text-4xl font-extrabold tracking-[-0.05em]">Talk about it</h2>
          <p className="mt-3 text-stone">For classrooms, clubs and family dinners.</p>
        </div>
        <ol className="space-y-4 md:col-span-8">
          {prompts.map((p, i) =>
          <li key={p} className="flex gap-5 border-t border-hair pt-4">
              <span className="font-anton text-3xl text-crier">Q{i + 1}</span>
              <span className="font-serif text-2xl leading-snug">{p}</span>
            </li>
          )}
        </ol>
      </div>
    </section>);

}